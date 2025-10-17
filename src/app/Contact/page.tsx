"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import createContact from "@/server-actions/create-contact";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

const ContactMe = () => {
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const form = e.currentTarget;
    setIsLoading(true);

    try {
      const response = await createContact(formData);

      if (response.success) {
        toast.success("Mensagem enviada com sucesso!");
        form.reset();
      } else {
        toast.error(`${response.error}`);
      }
    } catch (erro) {
      console.error("Erro:", erro);
      toast.error("Ocorreu um erro ao enviar a mensagem.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black">
      <Card className="mx-20 max-w-2xl w-full shadow-2xl border-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <CardContent className="p-10">
          {/* Header */}
          <div className="flex flex-col gap-4 text-center mb-8">
            <p className="text-sm font-medium text-purple-600 dark:text-purple-400 uppercase tracking-wider">
              Contact
            </p>

            <div className="space-y-3">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-900 bg-clip-text text-transparent">
                Get in Touch
              </h1>
              <p className="text-base text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                Love to hear from you! Please fill out the form below.
              </p>
            </div>
          </div>

          {/* UM ÚNICO FORM AQUI */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* Nome completo */}
            <div className="flex flex-row gap-4">
              <div className="flex-1">
                <label
                  htmlFor="firstname"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  First name
                </label>
                <Input
                  id="firstname"
                  name="firstname"
                  type="text"
                  required
                  className="
                transition-all duration-200
                border-gray-300 dark:border-gray-700
                focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
                placeholder:text-gray-400 
                placeholder:italic 
                placeholder:text-xs
                placeholder:opacity-50"
                  placeholder="Davi"
                />
              </div>

              <div className="flex-1">
                <label
                  htmlFor="lastname"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Last name
                </label>
                <Input
                  id="lastname"
                  name="lastname"
                  type="text"
                  required
                  className="
                transition-all duration-200
                border-gray-300 dark:border-gray-700
                focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
                placeholder:text-gray-400 
                placeholder:italic 
                placeholder:text-xs
                placeholder:opacity-50"
                  placeholder="Franco Cosinha"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                className="
              transition-all duration-200
              border-gray-300 dark:border-gray-700
              focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
              placeholder:text-gray-400 
              placeholder:italic 
              placeholder:text-xs
              placeholder:opacity-50"
                placeholder="davi@example.com"
              />
            </div>

            {/* Telefone */}
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Phone number
              </label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                className="
              transition-all duration-200
              border-gray-300 dark:border-gray-700
              focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
              placeholder:text-gray-400 
              placeholder:italic 
              placeholder:text-xs
              placeholder:opacity-50"
                placeholder="(11) 99793-8739"
              />
            </div>

            {/* Mensagem */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="
              w-full px-3 py-2 rounded-md
              transition-all duration-200
              border border-gray-300 dark:border-gray-700
              bg-white dark:bg-gray-950
              focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
              placeholder:text-gray-400 
              placeholder:italic 
              placeholder:text-xs
              placeholder:opacity-50
              resize-none"
                placeholder="Type your message here..."
              />
            </div>

            {/* Botão DENTRO do form */}
            <Button
              type="submit"
              className="
            rounded-full w-full h-12 text-base font-semibold
            bg-gradient-to-r from-purple-600 to-purple-900 
            hover:from-purple-700 hover:to-purple-950
            shadow-lg shadow-purple-500/30
            transition-all duration-300
            hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/40
            active:scale-[0.98]"
              disabled={isLoading}
            >
              {isLoading ? "Enviando..." : "Enviar Mensagem"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
};

export default ContactMe;
