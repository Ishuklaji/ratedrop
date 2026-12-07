"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { submitFeedback } from "@/app/actions";

export default function FeedbackSection() {
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("message", message);
    formData.append("email", email);

    const result = await submitFeedback(formData);

    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success("Thanks for the feedback!");
      setMessage("");
      setEmail("");
    }

    setLoading(false);
  };

  return (
    <section className="max-w-2xl mx-auto px-4 pb-20">
      <div className="bg-white rounded-xl border border-gray-200 p-8 text-center dark:bg-gray-900 dark:border-gray-800">
        <MessageSquare className="w-10 h-10 text-orange-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2 dark:text-gray-50">
          Got Feedback?
        </h3>
        <p className="text-gray-600 mb-6 dark:text-gray-400">
          Found a bug, or a site that won&apos;t track correctly? Let us know.
        </p>

        <form onSubmit={handleSubmit} className="text-left space-y-3">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="What's on your mind?"
            required
            disabled={loading}
            rows={4}
            className="w-full rounded-lg border border-input bg-transparent px-3 py-2 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50 md:text-sm resize-none"
          />

          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email (optional, for a reply)"
            disabled={loading}
          />

          <Button
            type="submit"
            disabled={loading}
            className="bg-orange-500 hover:bg-orange-600 w-full"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              "Send Feedback"
            )}
          </Button>
        </form>
      </div>
    </section>
  );
}
