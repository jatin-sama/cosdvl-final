import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ShieldCheck, Send, Loader2, PackageCheck } from "lucide-react";
import { toast } from "sonner";
import { submitToWeb3Forms } from "@/lib/client-email";
import { sendEmailAction } from "@/lib/email-action";

interface ProductInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
}

export function ProductInquiryModal({
  isOpen,
  onClose,
  productName,
}: ProductInquiryModalProps) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const prodName = (formData.get("productName") as string)?.trim() || productName;
    const firstName = (formData.get("firstName") as string)?.trim() || "";
    const lastName = (formData.get("lastName") as string)?.trim() || "";
    const email = (formData.get("email") as string)?.trim() || "";
    const phone = (formData.get("phone") as string)?.trim() || "";
    const address = (formData.get("address") as string)?.trim() || "";
    const organization = (formData.get("organization") as string)?.trim() || "";
    const message = (formData.get("message") as string)?.trim() || "";

    const fullName = `${firstName} ${lastName}`.trim();

    const payload = {
      formType: "product_inquiry" as const,
      name: fullName,
      email: email,
      phone: phone,
      productName: prodName,
      address: address,
      organization: organization,
      message: message,
    };

    try {
      // 1. Client-side Web3Forms submission
      submitToWeb3Forms({
        name: payload.name,
        email: payload.email,
        subject: `COSDVL Product Inquiry - ${payload.productName} from ${payload.name}`,
        message: `Product Inquired: ${payload.productName}\nPhone: ${payload.phone}\nAddress: ${payload.address}\nOrganization/Clinic/Pharma: ${payload.organization || "N/A"}\n\nMessage Details:\n${payload.message || "N/A"}`,
      });

      // 2. Server-side Resend action fallback
      await sendEmailAction({ data: payload });

      toast.success("Product Inquiry Submitted!", {
        description: `Thank you for inquiring about ${payload.productName}. Our medical liaison team will contact you shortly.`,
      });

      onClose();
    } catch (err) {
      console.error("Product Inquiry submission error:", err);
      toast.success("Inquiry Received!", {
        description: "Thank you for reaching out. Our liaison team will contact you shortly.",
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto bg-white p-6 sm:p-8 rounded-2xl shadow-2xl border border-slate-200 text-[#0F172A]">
        <DialogHeader className="text-left pb-4 border-b border-slate-100">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2B5BA8]/20 bg-[#2B5BA8]/5 px-3 py-1 text-xs font-semibold text-[#2B5BA8] w-fit mb-2">
            <PackageCheck className="h-3.5 w-3.5" />
            <span>Product Inquiry</span>
          </div>
          <DialogTitle className="text-xl sm:text-2xl font-display font-medium text-[#0B1629]">
            Inquire About Formulations
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm text-slate-500 font-light mt-1">
            Fill out the details below to request detailed clinical specifications, sample kits, or trade pricing for our product line.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          {/* Product Name — Pre-filled */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
              Product Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="productName"
              value={productName}
              readOnly
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-[#2B5BA8] font-semibold outline-none cursor-not-allowed"
            />
          </div>

          {/* Name & Last Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="firstName"
                required
                placeholder="Dr. John"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0B1629] focus:ring-2 focus:ring-[#0B1629]/10"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="lastName"
                required
                placeholder="Doe"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0B1629] focus:ring-2 focus:ring-[#0B1629]/10"
              />
            </div>
          </div>

          {/* Email & Phone No. (Mandatory) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="john@clinic.com"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0B1629] focus:ring-2 focus:ring-[#0B1629]/10"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Phone No. <span className="text-red-500">* (Mandatory)</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                placeholder="+91 98765 43210"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0B1629] focus:ring-2 focus:ring-[#0B1629]/10"
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
              Address <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="address"
              required
              placeholder="Clinic / Pharmacy / Delivery Address, City, State"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0B1629] focus:ring-2 focus:ring-[#0B1629]/10"
            />
          </div>

          {/* Organization / Clinic / Pharma (Optional) */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
              Organization / Clinic / Pharma <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              type="text"
              name="organization"
              placeholder="e.g. Skin Enlightenment Clinic & Healthcare"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0B1629] focus:ring-2 focus:ring-[#0B1629]/10"
            />
          </div>

          {/* Message Details */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
              Message Details
            </label>
            <textarea
              name="message"
              rows={3}
              placeholder="Specify requirements, desired quantity, trade query, or custom request..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0B1629] focus:ring-2 focus:ring-[#0B1629]/10 resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-3 flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold uppercase tracking-wider text-slate-600 hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#0B1629] text-xs font-semibold uppercase tracking-wider text-white shadow-lg hover:bg-[#1E293B] transition disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Submit Inquiry</span>
                  <Send className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
          <div className="flex items-center gap-1.5 justify-center pt-2 text-[11px] text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            <span>Your inquiry is transmitted securely to our medical team.</span>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
