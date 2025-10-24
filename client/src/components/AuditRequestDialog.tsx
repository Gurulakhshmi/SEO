import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertAuditRequestSchema, type InsertAuditRequest } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";

interface AuditRequestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AuditRequestDialog({ open, onOpenChange }: AuditRequestDialogProps) {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<InsertAuditRequest>({
    resolver: zodResolver(insertAuditRequestSchema),
    defaultValues: {
      name: "",
      email: "",
      website: "",
      phone: "",
    },
  });

  const auditMutation = useMutation({
    mutationFn: async (data: InsertAuditRequest) => {
      return await apiRequest("POST", "/api/audit-request", data);
    },
    onSuccess: () => {
      toast({
        title: "Audit request submitted!",
        description: "We'll analyze your website and send you a detailed report within 48 hours.",
      });
      form.reset();
      setSubmitted(true);
    },
    onError: (error: any) => {
      toast({
        title: "Failed to submit request",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertAuditRequest) => {
    auditMutation.mutate(data);
  };

  const handleClose = () => {
    setSubmitted(false);
    form.reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md" data-testid="dialog-audit-request">
        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <DialogHeader>
              <DialogTitle>Request Submitted!</DialogTitle>
              <DialogDescription>
                We'll analyze your website and send you a comprehensive SEO audit report within 48 hours.
              </DialogDescription>
            </DialogHeader>
            <Button onClick={handleClose} data-testid="button-close-audit-success">
              Close
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Get Your Free SEO Audit</DialogTitle>
              <DialogDescription>
                Enter your details and we'll send you a comprehensive SEO analysis of your website.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Your name" {...field} data-testid="input-audit-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email *</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="your@email.com" {...field} data-testid="input-audit-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="website"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Website URL *</FormLabel>
                      <FormControl>
                        <Input placeholder="https://yourwebsite.com" {...field} data-testid="input-audit-website" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="+91 98765 43210" {...field} value={field.value ?? ""} data-testid="input-audit-phone" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={auditMutation.isPending}
                  data-testid="button-audit-submit"
                >
                  {auditMutation.isPending ? "Submitting..." : "Get Free Audit"}
                </Button>
              </form>
            </Form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
