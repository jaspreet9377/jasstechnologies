import React from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight } from "lucide-react";
interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  projectDetails: string;
}
interface QuoteFormProps {
  buttonText?: string;
  buttonClassName?: string;
  showIcon?: boolean;
}
export const QuoteForm: React.FC<QuoteFormProps> = ({
  buttonText = "Get a Quote",
  buttonClassName = "bg-teal-600 hover:bg-teal-700 text-white",
  showIcon = false
}) => {
  const {
    register,
    handleSubmit,
    reset
  } = useForm<QuoteFormData>();
  const {
    toast
  } = useToast();
  const [open, setOpen] = React.useState(false);
  const onSubmit = async (data: QuoteFormData) => {
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Quote Request Received",
        description: "We'll get back to you within 24 hours."
      });
      reset();
      setOpen(false);
    }, 1000);
  };
  return <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Request a Quote</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Input placeholder="Your Name" {...register("name", {
            required: true
          })} />
          </div>
          <div>
            <Input placeholder="Email" type="email" {...register("email", {
            required: true
          })} />
          </div>
          <div>
            <Input placeholder="Phone Number" {...register("phone", {
            required: true
          })} />
          </div>
          <div>
            <Input placeholder="Company Name" {...register("company")} />
          </div>
          <div>
            <Textarea placeholder="Project Details" {...register("projectDetails", {
            required: true
          })} className="min-h-[100px]" />
          </div>
          <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700">
            Submit Request
          </Button>
        </form>
      </DialogContent>
    </Dialog>;
};