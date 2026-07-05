import { createActor } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useAuthStore } from "@/store/authStore";
import { useCartStore, useCartTotal } from "@/store/cartStore";
import type { Address, AddressInput, OrderInput, PaymentMethod } from "@/types";
import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  BadgeCheck,
  Building2,
  Check,
  ChevronRight,
  CreditCard,
  Loader2,
  MapPin,
  Plus,
  ShieldCheck,
  Smartphone,
  Tag,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const STEPS = ["Delivery Address", "Payment Method"] as const;
type Step = 0 | 1;

const UPI_REGEX = /^[a-zA-Z0-9._-]+@[a-zA-Z]{2,}$/;

const CARD_NUMBER_REGEX = /^\d{16}$/;
const EXPIRY_REGEX = /^(0[1-9]|1[0-2])\/([2-9]\d)$/;
const CVV_REGEX = /^\d{3,4}$/;
const IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/;

const emptyAddress: AddressInput = {
  name: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
  isDefault: false,
};

function CheckoutInner() {
  const navigate = useNavigate();
  const { items, referralCode, applyReferralCode, clearCart } = useCartStore();
  const { subtotal, total, totalKg, discountAmount } = useCartTotal();
  const { user } = useAuthStore();
  const { identity } = useInternetIdentity();
  const { actor, isFetching } = useActor(createActor);
  const isAuthenticated = !!(identity || user);

  const [step, setStep] = useState<Step>(0);
  const [selectedAddressId, setSelectedAddressId] = useState<bigint | null>(
    null,
  );
  const [showNewForm, setShowNewForm] = useState(false);
  const [newAddress, setNewAddress] = useState<AddressInput>(emptyAddress);
  const [saveAddress, setSaveAddress] = useState(true);
  const [pendingAddress, setPendingAddress] = useState<AddressInput | null>(
    null,
  );
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "upi" | "bank">(
    "stripe",
  );
  const [upiId, setUpiId] = useState("");
  const [upiError, setUpiError] = useState("");

  // Card payment state
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardVerified, setCardVerified] = useState(false);
  const [cardErrors, setCardErrors] = useState<{
    name?: string;
    number?: string;
    expiry?: string;
    cvv?: string;
  }>({});

  // Bank transfer state
  const [bankHolderName, setBankHolderName] = useState("");
  const [bankAccountNumber, setBankAccountNumber] = useState("");
  const [bankConfirmAccount, setBankConfirmAccount] = useState("");
  const [bankIfsc, setBankIfsc] = useState("");
  const [bankName, setBankName] = useState("");
  const [bankVerified, setBankVerified] = useState(false);
  const [bankErrors, setBankErrors] = useState<{
    holderName?: string;
    accountNumber?: string;
    confirmAccount?: string;
    ifsc?: string;
    bankName?: string;
  }>({});
  const [phoneError, setPhoneError] = useState("");
  const [pincodeError, setPincodeError] = useState("");
  const [referralInput, setReferralInput] = useState("");
  const [referralError, setReferralError] = useState("");
  const [referralApplying, setReferralApplying] = useState(false);

  // Load saved addresses
  const { data: profile } = useQuery({
    queryKey: ["user-profile"],
    queryFn: async () => (actor ? actor.getUserProfile() : null),
    enabled: !!actor && !isFetching,
  });

  const savedAddresses: Address[] = profile?.addresses ?? [];

  useEffect(() => {
    if (savedAddresses.length > 0 && selectedAddressId === null) {
      const def = savedAddresses.find((a) => a.isDefault);
      setSelectedAddressId(def ? def.id : savedAddresses[0].id);
    } else if (savedAddresses.length === 0) {
      setShowNewForm(true);
    }
  }, [savedAddresses, selectedAddressId]);

  // Add address mutation
  const addAddressMutation = useMutation({
    mutationFn: async (input: AddressInput) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.addAddress(input);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
  });

  // Create order mutation
  const createOrderMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");

      let shippingAddress: Address | undefined;
      if (selectedAddressId !== null && !showNewForm) {
        shippingAddress = savedAddresses.find(
          (a) => a.id === selectedAddressId,
        );
      } else if (pendingAddress) {
        // Unsaved address: cast to Address with synthetic id for order creation
        shippingAddress = { ...pendingAddress, id: BigInt(0) };
      }
      if (!shippingAddress)
        throw new Error("Please select or add a delivery address");

      let payment: PaymentMethod;
      if (paymentMethod === "stripe") {
        payment = { __kind__: "Stripe", Stripe: null };
      } else if (paymentMethod === "upi") {
        if (!UPI_REGEX.test(upiId)) throw new Error("Invalid UPI ID format");
        payment = { __kind__: "UPI", UPI: upiId };
      } else {
        payment = { __kind__: "BankTransfer", BankTransfer: null };
      }

      const orderInput: OrderInput = {
        items: items.map((i) => ({
          productId: BigInt(i.productId),
          productName: i.productName,
          pricePerKg: i.pricePerKg,
          quantityKg: i.quantityKg,
        })),
        shippingAddress,
        paymentMethod: payment,
        referralCode: referralCode ?? undefined,
      };

      const result = await actor.createOrder(orderInput);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      clearCart();
      toast.success("Order placed! Thank you for your purchase.");
      navigate({ to: "/" });
    },
    onError: (err: Error) => toast.error(err.message),
  });

  // Card formatting helpers
  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const handleVerifyCard = () => {
    const errs: typeof cardErrors = {};
    if (!cardName.trim()) errs.name = "Cardholder name is required";
    const rawNumber = cardNumber.replace(/\s/g, "");
    if (!CARD_NUMBER_REGEX.test(rawNumber))
      errs.number = "Enter a valid 16-digit card number";
    if (!EXPIRY_REGEX.test(cardExpiry))
      errs.expiry = "Enter a valid expiry date (MM/YY)";
    if (!CVV_REGEX.test(cardCvv)) errs.cvv = "Enter a valid CVV (3–4 digits)";
    setCardErrors(errs);
    if (Object.keys(errs).length === 0) setCardVerified(true);
  };

  const handleVerifyBank = () => {
    const errs: typeof bankErrors = {};
    if (!bankHolderName.trim())
      errs.holderName = "Account holder name is required";
    const acNum = bankAccountNumber.replace(/\s/g, "");
    if (!/^\d{9,18}$/.test(acNum))
      errs.accountNumber = "Enter a valid 9–18 digit account number";
    if (bankConfirmAccount.replace(/\s/g, "") !== acNum)
      errs.confirmAccount = "Account numbers do not match";
    if (!IFSC_REGEX.test(bankIfsc.toUpperCase()))
      errs.ifsc = "Enter a valid IFSC code (e.g. SBIN0001234)";
    if (!bankName.trim()) errs.bankName = "Bank name is required";
    setBankErrors(errs);
    if (Object.keys(errs).length === 0) setBankVerified(true);
  };

  const handleAddressNext = async () => {
    if (showNewForm || savedAddresses.length === 0) {
      if (
        !newAddress.name ||
        !newAddress.phone ||
        !newAddress.line1 ||
        !newAddress.city ||
        !newAddress.state ||
        !newAddress.pincode
      ) {
        toast.error("Please fill in all required address fields");
        return;
      }
      if (newAddress.phone.length !== 10) {
        setPhoneError("Phone number must be exactly 10 digits");
        toast.error("Phone number must be exactly 10 digits");
        return;
      }
      if (newAddress.pincode.length !== 6) {
        setPincodeError("Pincode must be exactly 6 digits");
        toast.error("Pincode must be exactly 6 digits");
        return;
      }
      if (saveAddress) {
        if (!actor) {
          toast.error("Not ready yet, please try again");
          return;
        }
        try {
          const newId = await addAddressMutation.mutateAsync(newAddress);
          setSelectedAddressId(newId);
          setShowNewForm(false);
          toast.success("Address saved successfully!");
        } catch (e) {
          const msg = e instanceof Error ? e.message : "Failed to save address";
          toast.error(msg);
          return;
        }
      }
      // If saveAddress is false, store in-session only and proceed
      if (!saveAddress) {
        setPendingAddress(newAddress);
      }
    } else if (selectedAddressId === null) {
      toast.error("Please select a delivery address");
      return;
    }
    setStep(1);
  };

  const handleApplyReferral = async () => {
    if (!referralInput.trim()) return;
    if (!actor) {
      toast.error("Not connected");
      return;
    }
    setReferralApplying(true);
    setReferralError("");
    try {
      const result = await actor.applyReferralCode(
        referralInput.trim(),
        subtotal,
      );
      if (result.__kind__ === "err") {
        setReferralError(result.err || "Invalid referral code");
      } else {
        const discount = result.ok ?? 0;
        applyReferralCode(referralInput.trim(), Number(discount));
        toast.success(
          `Referral applied! You saved ₹${Number(discount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`,
        );
        setReferralInput("");
      }
    } catch (_e) {
      setReferralError("Failed to apply referral code");
    } finally {
      setReferralApplying(false);
    }
  };

  const handlePaymentNext = async () => {
    if (paymentMethod === "upi") {
      if (!UPI_REGEX.test(upiId)) {
        setUpiError("Invalid UPI ID. Format: yourname@bank");
        return;
      }
      setUpiError("");
      createOrderMutation.mutate();
      return;
    }

    if (paymentMethod === "bank") {
      if (!bankVerified) {
        toast.error("Please verify your bank account details first");
        return;
      }
      createOrderMutation.mutate();
      return;
    }

    // Card payment
    if (!cardVerified) {
      toast.error("Please verify your card details first");
      return;
    }
    createOrderMutation.mutate();
  };

  const _selectedAddress =
    selectedAddressId !== null
      ? savedAddresses.find((a) => a.id === selectedAddressId)
      : null;

  // Suppress unused variable lint for isAuthenticated (kept for future use)
  void isAuthenticated;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Progress */}
      <div className="mb-10">
        <div className="flex items-center gap-0">
          {STEPS.map((label, i) => (
            <div
              key={label}
              className="flex items-center flex-1 last:flex-none"
            >
              <button
                type="button"
                disabled={i > step}
                onClick={() => i < step && setStep(i as Step)}
                className="flex items-center gap-2 group"
                data-ocid={`checkout.step_${i + 1}_button`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-smooth ${
                    i < step
                      ? "bg-primary text-primary-foreground"
                      : i === step
                        ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {i < step ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                <span
                  className={`hidden sm:block text-sm font-medium ${
                    i === step ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {label}
                </span>
              </button>
              {i < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-3 ${i < step ? "bg-primary" : "bg-border"}`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Panel */}
        <div className="lg:col-span-2">
          {/* Step 0: Address */}
          {step === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5"
            >
              <h2 className="font-display font-bold text-xl text-foreground flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" /> Delivery Address
              </h2>

              {/* Saved Addresses */}
              {savedAddresses.length > 0 && (
                <RadioGroup
                  value={selectedAddressId?.toString() ?? ""}
                  onValueChange={(v) => {
                    setSelectedAddressId(BigInt(v));
                    setShowNewForm(false);
                  }}
                  className="space-y-3"
                >
                  {savedAddresses.map((addr, idx) => (
                    <label
                      key={addr.id.toString()}
                      htmlFor={`addr-${idx}`}
                      data-ocid={`checkout.address_card.${idx + 1}`}
                      className={`flex items-start gap-3 border rounded-xl p-4 cursor-pointer transition-smooth ${
                        selectedAddressId === addr.id
                          ? "border-primary bg-primary/5"
                          : "border-border bg-card hover:border-primary/40"
                      }`}
                    >
                      <RadioGroupItem
                        value={addr.id.toString()}
                        id={`addr-${idx}`}
                        className="mt-1"
                      />
                      <div className="min-w-0">
                        <div className="font-semibold text-foreground flex items-center gap-2">
                          {addr.name}
                          {addr.isDefault && (
                            <Badge variant="secondary" className="text-xs">
                              Default
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {addr.line1}
                          {addr.line2 ? `, ${addr.line2}` : ""}, {addr.city},{" "}
                          {addr.state} - {addr.pincode}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {addr.phone}
                        </p>
                      </div>
                    </label>
                  ))}
                </RadioGroup>
              )}

              {/* Add New Toggle */}
              {!showNewForm ? (
                <button
                  type="button"
                  onClick={() => setShowNewForm(true)}
                  className="flex items-center gap-2 text-sm text-primary hover:underline"
                  data-ocid="checkout.add_address_button"
                >
                  <Plus className="w-4 h-4" /> Add New Address
                </button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="border border-border rounded-xl p-5 space-y-4 bg-card"
                >
                  <h3 className="font-semibold text-foreground">New Address</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label htmlFor="addr-name">Full Name *</Label>
                      <Input
                        id="addr-name"
                        value={newAddress.name}
                        onChange={(e) =>
                          setNewAddress({ ...newAddress, name: e.target.value })
                        }
                        data-ocid="checkout.name_input"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="addr-phone">Phone *</Label>
                      <Input
                        id="addr-phone"
                        type="tel"
                        maxLength={10}
                        value={newAddress.phone}
                        onKeyDown={(e) => {
                          if (
                            !/^[0-9]$/.test(e.key) &&
                            ![
                              "Backspace",
                              "Delete",
                              "Tab",
                              "ArrowLeft",
                              "ArrowRight",
                            ].includes(e.key)
                          ) {
                            e.preventDefault();
                          }
                        }}
                        onChange={(e) => {
                          const val = e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10);
                          setNewAddress({ ...newAddress, phone: val });
                          setPhoneError(
                            val.length > 0 && val.length < 10
                              ? "Phone number must be exactly 10 digits"
                              : "",
                          );
                        }}
                        onBlur={() => {
                          if (
                            newAddress.phone &&
                            newAddress.phone.length !== 10
                          ) {
                            setPhoneError(
                              "Phone number must be exactly 10 digits",
                            );
                          }
                        }}
                        className={phoneError ? "border-destructive" : ""}
                        data-ocid="checkout.phone_input"
                      />
                      {phoneError && (
                        <p
                          className="text-xs text-destructive flex items-center gap-1"
                          data-ocid="checkout.phone_error"
                        >
                          <AlertCircle className="w-3 h-3" /> {phoneError}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="addr-line1">Address Line 1 *</Label>
                    <Input
                      id="addr-line1"
                      value={newAddress.line1}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, line1: e.target.value })
                      }
                      data-ocid="checkout.line1_input"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="addr-line2">Address Line 2</Label>
                    <Input
                      id="addr-line2"
                      value={newAddress.line2}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, line2: e.target.value })
                      }
                      data-ocid="checkout.line2_input"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <Label htmlFor="addr-city">City *</Label>
                      <Input
                        id="addr-city"
                        value={newAddress.city}
                        onChange={(e) =>
                          setNewAddress({ ...newAddress, city: e.target.value })
                        }
                        data-ocid="checkout.city_input"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="addr-state">State *</Label>
                      <Input
                        id="addr-state"
                        value={newAddress.state}
                        onChange={(e) =>
                          setNewAddress({
                            ...newAddress,
                            state: e.target.value,
                          })
                        }
                        data-ocid="checkout.state_input"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="addr-pin">Pincode *</Label>
                      <Input
                        id="addr-pin"
                        type="tel"
                        maxLength={6}
                        value={newAddress.pincode}
                        onKeyDown={(e) => {
                          if (
                            !/^[0-9]$/.test(e.key) &&
                            ![
                              "Backspace",
                              "Delete",
                              "Tab",
                              "ArrowLeft",
                              "ArrowRight",
                            ].includes(e.key)
                          ) {
                            e.preventDefault();
                          }
                        }}
                        onChange={(e) => {
                          const val = e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 6);
                          setNewAddress({ ...newAddress, pincode: val });
                          setPincodeError(
                            val.length > 0 && val.length < 6
                              ? "Pincode must be exactly 6 digits"
                              : "",
                          );
                        }}
                        onBlur={() => {
                          if (
                            newAddress.pincode &&
                            newAddress.pincode.length !== 6
                          ) {
                            setPincodeError("Pincode must be exactly 6 digits");
                          }
                        }}
                        className={pincodeError ? "border-destructive" : ""}
                        data-ocid="checkout.pincode_input"
                      />
                      {pincodeError && (
                        <p
                          className="text-xs text-destructive flex items-center gap-1"
                          data-ocid="checkout.pincode_error"
                        >
                          <AlertCircle className="w-3 h-3" /> {pincodeError}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="save-addr"
                      checked={saveAddress}
                      onCheckedChange={(v) => setSaveAddress(Boolean(v))}
                      data-ocid="checkout.save_address_checkbox"
                    />
                    <Label
                      htmlFor="save-addr"
                      className="text-sm cursor-pointer"
                    >
                      Save this address for future orders
                    </Label>
                  </div>
                  {savedAddresses.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowNewForm(false)}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      Cancel
                    </button>
                  )}
                </motion.div>
              )}

              <Button
                type="button"
                size="lg"
                className="gap-2 w-full sm:w-auto"
                onClick={handleAddressNext}
                disabled={addAddressMutation.isPending}
                data-ocid="checkout.address_continue_button"
              >
                {addAddressMutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : null}
                Continue to Payment
                <ChevronRight className="w-4 h-4" />
              </Button>
            </motion.div>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5"
            >
              <h2 className="font-display font-bold text-xl text-foreground flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" /> Payment Method
              </h2>

              {/* Referral Code */}
              <div
                className="border border-border rounded-xl p-4 bg-card space-y-2"
                data-ocid="checkout.referral_section"
              >
                <p className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Tag className="w-4 h-4 text-primary" /> Referral Code
                </p>
                {discountAmount > 0 && referralCode ? (
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="gap-1">
                      <Check className="w-3 h-3" /> {referralCode} applied
                    </Badge>
                    <span className="text-sm text-primary font-medium">
                      -₹
                      {discountAmount.toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                      })}{" "}
                      off
                    </span>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter referral code"
                      value={referralInput}
                      onChange={(e) => {
                        setReferralInput(e.target.value);
                        setReferralError("");
                      }}
                      className={`flex-1 ${referralError ? "border-destructive" : ""}`}
                      data-ocid="checkout.referral_input"
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleApplyReferral()
                      }
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleApplyReferral}
                      disabled={referralApplying || !referralInput.trim()}
                      data-ocid="checkout.referral_apply_button"
                    >
                      {referralApplying ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        "Apply"
                      )}
                    </Button>
                  </div>
                )}
                {referralError && (
                  <p
                    className="text-xs text-destructive flex items-center gap-1"
                    data-ocid="checkout.referral_error"
                  >
                    <AlertCircle className="w-3 h-3" /> {referralError}
                  </p>
                )}
              </div>

              <RadioGroup
                value={paymentMethod}
                onValueChange={(v) =>
                  setPaymentMethod(v as "stripe" | "upi" | "bank")
                }
                className="space-y-3"
              >
                {/* Card / Stripe */}
                <label
                  htmlFor="pay-stripe"
                  data-ocid="checkout.payment_stripe_card"
                  className={`flex items-start gap-3 border rounded-xl p-4 cursor-pointer transition-smooth ${
                    paymentMethod === "stripe"
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <RadioGroupItem
                    value="stripe"
                    id="pay-stripe"
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-foreground flex items-center gap-2">
                      <CreditCard className="w-4 h-4" /> Card / Online Payment
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Secure online payment processed by Stripe
                    </p>
                    {paymentMethod === "stripe" && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-3 space-y-3"
                      >
                        {cardVerified ? (
                          <div
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-50 border border-green-200 text-green-700"
                            data-ocid="checkout.card_verified_badge"
                          >
                            <BadgeCheck className="w-4 h-4 shrink-0" />
                            <span className="text-sm font-semibold">
                              Card Verified
                            </span>
                          </div>
                        ) : null}
                        <div className="rounded-lg border border-border bg-card p-4 space-y-3">
                          {/* Cardholder Name */}
                          <div className="space-y-1">
                            <Label htmlFor="card-name">Cardholder Name *</Label>
                            <Input
                              id="card-name"
                              placeholder="Name as on card"
                              value={cardName}
                              onChange={(e) => {
                                setCardName(e.target.value);
                                setCardVerified(false);
                                setCardErrors((p) => ({
                                  ...p,
                                  name: undefined,
                                }));
                              }}
                              className={
                                cardErrors.name ? "border-destructive" : ""
                              }
                              data-ocid="checkout.card_name_input"
                            />
                            {cardErrors.name && (
                              <p
                                className="text-xs text-destructive flex items-center gap-1"
                                data-ocid="checkout.card_name_error"
                              >
                                <AlertCircle className="w-3 h-3" />{" "}
                                {cardErrors.name}
                              </p>
                            )}
                          </div>
                          {/* Card Number */}
                          <div className="space-y-1">
                            <Label htmlFor="card-number">Card Number *</Label>
                            <Input
                              id="card-number"
                              placeholder="XXXX XXXX XXXX XXXX"
                              value={cardNumber}
                              maxLength={19}
                              onChange={(e) => {
                                setCardNumber(formatCardNumber(e.target.value));
                                setCardVerified(false);
                                setCardErrors((p) => ({
                                  ...p,
                                  number: undefined,
                                }));
                              }}
                              className={`font-mono tracking-widest ${cardErrors.number ? "border-destructive" : ""}`}
                              data-ocid="checkout.card_number_input"
                            />
                            {cardErrors.number && (
                              <p
                                className="text-xs text-destructive flex items-center gap-1"
                                data-ocid="checkout.card_number_error"
                              >
                                <AlertCircle className="w-3 h-3" />{" "}
                                {cardErrors.number}
                              </p>
                            )}
                          </div>
                          {/* Expiry + CVV */}
                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <Label htmlFor="card-expiry">Expiry Date *</Label>
                              <Input
                                id="card-expiry"
                                placeholder="MM/YY"
                                value={cardExpiry}
                                maxLength={5}
                                onChange={(e) => {
                                  setCardExpiry(formatExpiry(e.target.value));
                                  setCardVerified(false);
                                  setCardErrors((p) => ({
                                    ...p,
                                    expiry: undefined,
                                  }));
                                }}
                                className={
                                  cardErrors.expiry ? "border-destructive" : ""
                                }
                                data-ocid="checkout.card_expiry_input"
                              />
                              {cardErrors.expiry && (
                                <p
                                  className="text-xs text-destructive flex items-center gap-1"
                                  data-ocid="checkout.card_expiry_error"
                                >
                                  <AlertCircle className="w-3 h-3" />{" "}
                                  {cardErrors.expiry}
                                </p>
                              )}
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="card-cvv">CVV *</Label>
                              <Input
                                id="card-cvv"
                                placeholder="123"
                                type="password"
                                maxLength={4}
                                value={cardCvv}
                                onChange={(e) => {
                                  setCardCvv(
                                    e.target.value
                                      .replace(/\D/g, "")
                                      .slice(0, 4),
                                  );
                                  setCardVerified(false);
                                  setCardErrors((p) => ({
                                    ...p,
                                    cvv: undefined,
                                  }));
                                }}
                                className={
                                  cardErrors.cvv ? "border-destructive" : ""
                                }
                                data-ocid="checkout.card_cvv_input"
                              />
                              {cardErrors.cvv && (
                                <p
                                  className="text-xs text-destructive flex items-center gap-1"
                                  data-ocid="checkout.card_cvv_error"
                                >
                                  <AlertCircle className="w-3 h-3" />{" "}
                                  {cardErrors.cvv}
                                </p>
                              )}
                            </div>
                          </div>
                          {!cardVerified && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="gap-2 border-primary text-primary hover:bg-primary/10"
                              onClick={handleVerifyCard}
                              data-ocid="checkout.verify_card_button"
                            >
                              <ShieldCheck className="w-4 h-4" /> Verify Card
                            </Button>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </label>

                {/* UPI */}
                <label
                  htmlFor="pay-upi"
                  data-ocid="checkout.payment_upi_card"
                  className={`flex items-start gap-3 border rounded-xl p-4 cursor-pointer transition-smooth ${
                    paymentMethod === "upi"
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <RadioGroupItem value="upi" id="pay-upi" className="mt-1" />
                  <div className="flex-1">
                    <div className="font-semibold text-foreground flex items-center gap-2">
                      <Smartphone className="w-4 h-4" /> UPI Payment
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Pay directly via UPI (GPay, PhonePe, Paytm)
                    </p>
                    {paymentMethod === "upi" && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-3 space-y-1"
                      >
                        <Label htmlFor="upi-id">UPI ID</Label>
                        <Input
                          id="upi-id"
                          placeholder="yourname@bank"
                          value={upiId}
                          onChange={(e) => {
                            setUpiId(e.target.value);
                            setUpiError("");
                          }}
                          className={upiError ? "border-destructive" : ""}
                          data-ocid="checkout.upi_input"
                        />
                        {upiError && (
                          <p
                            className="text-xs text-destructive flex items-center gap-1"
                            data-ocid="checkout.upi_error"
                          >
                            <AlertCircle className="w-3 h-3" /> {upiError}
                          </p>
                        )}
                      </motion.div>
                    )}
                  </div>
                </label>

                {/* Bank Transfer */}
                <label
                  htmlFor="pay-bank"
                  data-ocid="checkout.payment_bank_card"
                  className={`flex items-start gap-3 border rounded-xl p-4 cursor-pointer transition-smooth ${
                    paymentMethod === "bank"
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <RadioGroupItem value="bank" id="pay-bank" className="mt-1" />
                  <div className="flex-1">
                    <div className="font-semibold text-foreground flex items-center gap-2">
                      <Building2 className="w-4 h-4" /> Bank Transfer
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Direct NEFT/RTGS bank transfer
                    </p>
                    {paymentMethod === "bank" && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-3 space-y-3"
                      >
                        {bankVerified ? (
                          <div
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-50 border border-green-200 text-green-700"
                            data-ocid="checkout.bank_verified_badge"
                          >
                            <BadgeCheck className="w-4 h-4 shrink-0" />
                            <span className="text-sm font-semibold">
                              Account Verified
                            </span>
                          </div>
                        ) : null}
                        <div className="rounded-lg border border-border bg-card p-4 space-y-3">
                          {/* Account Holder Name */}
                          <div className="space-y-1">
                            <Label htmlFor="bank-holder">
                              Account Holder Name *
                            </Label>
                            <Input
                              id="bank-holder"
                              placeholder="Full name on account"
                              value={bankHolderName}
                              onChange={(e) => {
                                setBankHolderName(e.target.value);
                                setBankVerified(false);
                                setBankErrors((p) => ({
                                  ...p,
                                  holderName: undefined,
                                }));
                              }}
                              className={
                                bankErrors.holderName
                                  ? "border-destructive"
                                  : ""
                              }
                              data-ocid="checkout.bank_holder_input"
                            />
                            {bankErrors.holderName && (
                              <p
                                className="text-xs text-destructive flex items-center gap-1"
                                data-ocid="checkout.bank_holder_error"
                              >
                                <AlertCircle className="w-3 h-3" />{" "}
                                {bankErrors.holderName}
                              </p>
                            )}
                          </div>
                          {/* Account Number */}
                          <div className="space-y-1">
                            <Label htmlFor="bank-account">
                              Bank Account Number *
                            </Label>
                            <Input
                              id="bank-account"
                              placeholder="9–18 digit account number"
                              value={bankAccountNumber}
                              maxLength={18}
                              onChange={(e) => {
                                setBankAccountNumber(
                                  e.target.value
                                    .replace(/\D/g, "")
                                    .slice(0, 18),
                                );
                                setBankVerified(false);
                                setBankErrors((p) => ({
                                  ...p,
                                  accountNumber: undefined,
                                }));
                              }}
                              className={`font-mono ${bankErrors.accountNumber ? "border-destructive" : ""}`}
                              data-ocid="checkout.bank_account_input"
                            />
                            {bankErrors.accountNumber && (
                              <p
                                className="text-xs text-destructive flex items-center gap-1"
                                data-ocid="checkout.bank_account_error"
                              >
                                <AlertCircle className="w-3 h-3" />{" "}
                                {bankErrors.accountNumber}
                              </p>
                            )}
                          </div>
                          {/* Confirm Account Number */}
                          <div className="space-y-1">
                            <Label htmlFor="bank-confirm">
                              Confirm Account Number *
                            </Label>
                            <Input
                              id="bank-confirm"
                              placeholder="Re-enter account number"
                              value={bankConfirmAccount}
                              maxLength={18}
                              onChange={(e) => {
                                setBankConfirmAccount(
                                  e.target.value
                                    .replace(/\D/g, "")
                                    .slice(0, 18),
                                );
                                setBankVerified(false);
                                setBankErrors((p) => ({
                                  ...p,
                                  confirmAccount: undefined,
                                }));
                              }}
                              className={`font-mono ${bankErrors.confirmAccount ? "border-destructive" : ""}`}
                              data-ocid="checkout.bank_confirm_input"
                            />
                            {bankErrors.confirmAccount && (
                              <p
                                className="text-xs text-destructive flex items-center gap-1"
                                data-ocid="checkout.bank_confirm_error"
                              >
                                <AlertCircle className="w-3 h-3" />{" "}
                                {bankErrors.confirmAccount}
                              </p>
                            )}
                          </div>
                          {/* IFSC Code */}
                          <div className="space-y-1">
                            <Label htmlFor="bank-ifsc">IFSC Code *</Label>
                            <Input
                              id="bank-ifsc"
                              placeholder="e.g. SBIN0001234"
                              value={bankIfsc}
                              maxLength={11}
                              onChange={(e) => {
                                setBankIfsc(e.target.value.toUpperCase());
                                setBankVerified(false);
                                setBankErrors((p) => ({
                                  ...p,
                                  ifsc: undefined,
                                }));
                              }}
                              className={`font-mono tracking-wider ${bankErrors.ifsc ? "border-destructive" : ""}`}
                              data-ocid="checkout.bank_ifsc_input"
                            />
                            {bankErrors.ifsc && (
                              <p
                                className="text-xs text-destructive flex items-center gap-1"
                                data-ocid="checkout.bank_ifsc_error"
                              >
                                <AlertCircle className="w-3 h-3" />{" "}
                                {bankErrors.ifsc}
                              </p>
                            )}
                          </div>
                          {/* Bank Name */}
                          <div className="space-y-1">
                            <Label htmlFor="bank-name">Bank Name *</Label>
                            <Input
                              id="bank-name"
                              placeholder="e.g. State Bank of India"
                              value={bankName}
                              onChange={(e) => {
                                setBankName(e.target.value);
                                setBankVerified(false);
                                setBankErrors((p) => ({
                                  ...p,
                                  bankName: undefined,
                                }));
                              }}
                              className={
                                bankErrors.bankName ? "border-destructive" : ""
                              }
                              data-ocid="checkout.bank_name_input"
                            />
                            {bankErrors.bankName && (
                              <p
                                className="text-xs text-destructive flex items-center gap-1"
                                data-ocid="checkout.bank_name_error"
                              >
                                <AlertCircle className="w-3 h-3" />{" "}
                                {bankErrors.bankName}
                              </p>
                            )}
                          </div>
                          {!bankVerified && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="gap-2 border-primary text-primary hover:bg-primary/10"
                              onClick={handleVerifyBank}
                              data-ocid="checkout.verify_bank_button"
                            >
                              <ShieldCheck className="w-4 h-4" /> Verify Account
                            </Button>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </label>
              </RadioGroup>

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(0)}
                  data-ocid="checkout.back_button"
                >
                  Back
                </Button>
                <Button
                  type="button"
                  size="lg"
                  className="gap-2"
                  onClick={handlePaymentNext}
                  disabled={
                    createOrderMutation.isPending ||
                    (paymentMethod === "stripe" && !cardVerified) ||
                    (paymentMethod === "bank" && !bankVerified)
                  }
                  data-ocid="checkout.payment_continue_button"
                >
                  {createOrderMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Processing...
                    </>
                  ) : (
                    <>
                      Confirm &amp; Place Order
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-xl p-5 sticky top-24 space-y-4">
            <h3 className="font-display font-bold text-foreground">
              Order Summary
            </h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex justify-between text-sm"
                >
                  <span className="text-muted-foreground truncate max-w-[140px]">
                    {item.productName} · {item.quantityKg}kg
                  </span>
                  <span className="text-foreground font-medium ml-2">
                    ₹
                    {(item.pricePerKg * item.quantityKg).toLocaleString(
                      "en-IN",
                      { minimumFractionDigits: 2 },
                    )}
                  </span>
                </div>
              ))}
            </div>
            <Separator />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>
                  ₹
                  {subtotal.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between">
                  <span className="text-primary">Discount</span>
                  <span className="text-primary">
                    -₹
                    {discountAmount.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
              )}
            </div>
            <Separator />
            <div className="flex justify-between items-baseline">
              <span className="font-bold text-foreground">Total</span>
              <div className="text-right">
                <div className="font-display font-bold text-xl text-primary">
                  ₹{total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </div>
                <div className="text-xs text-muted-foreground">
                  {totalKg.toFixed(2)} kg
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return <CheckoutInner />;
}
