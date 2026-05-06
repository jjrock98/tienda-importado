import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { ShoppingCart, MapPin, Trash2, ArrowLeft, Send } from "lucide-react";
import { Link } from "wouter";

const formSchema = z.object({
  deliveryMethod: z.enum(["moto", "correo", "local"]),
  fullName: z.string().min(2, "El nombre es requerido"),
  address: z.string().optional(),
  locality: z.string().optional(),
  province: z.string().optional(),
  zipCode: z.string().optional(),
}).superRefine((data, ctx) => {
  if (data.deliveryMethod !== "local") {
    if (!data.address || data.address.trim() === "") {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "La dirección es requerida", path: ["address"] });
    }
    if (!data.locality || data.locality.trim() === "") {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "La localidad es requerida", path: ["locality"] });
    }
    if (!data.province || data.province.trim() === "") {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "La provincia es requerida", path: ["province"] });
    }
  }
});

type FormValues = z.infer<typeof formSchema>;

export default function Carrito() {
  const { items, removeItem, totalItems } = useCart();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      deliveryMethod: "moto",
      fullName: "",
      address: "",
      locality: "",
      province: "",
      zipCode: "",
    },
  });

  const deliveryMethod = form.watch("deliveryMethod");

  const onSubmit = (data: FormValues) => {
    let message = `*NUEVO PEDIDO - Claros Importados*\n\n`;
    message += `*PRODUCTOS:*\n`;
    
    items.forEach(item => {
      const typeStr = item.type === "docena" ? "Docena" : "Media Docena";
      message += `- ${item.quantity}x [${typeStr}] ${item.productName}\n`;
    });
    
    message += `\n*TOTAL UNIDADES:* ${totalItems}\n\n`;
    message += `*TIPO DE ENTREGA:* ${
      data.deliveryMethod === "moto" ? "Envío en moto" : 
      data.deliveryMethod === "correo" ? "Correo" : "Retiro en local"
    }\n`;
    
    message += `*DATOS DEL CLIENTE:*\n`;
    message += `Nombre: ${data.fullName}\n`;
    
    if (data.deliveryMethod !== "local") {
      message += `Dirección: ${data.address}\n`;
      message += `Localidad: ${data.locality}\n`;
      message += `Provincia: ${data.province}\n`;
      if (data.zipCode) message += `CP: ${data.zipCode}\n`;
    }

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/5491164730523?text=${encodedMessage}`, "_blank");
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-4xl text-center">
        <div className="bg-card border border-border rounded-2xl p-12 flex flex-col items-center justify-center shadow-sm">
          <div className="h-24 w-24 bg-muted rounded-full flex items-center justify-center mb-6">
            <ShoppingCart className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-4">Tu carrito está vacío</h2>
          <p className="text-muted-foreground mb-8 max-w-md">
            No has agregado ningún producto todavía. Explora nuestro catálogo para encontrar lo que buscas.
          </p>
          <Link href="/">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white group" data-testid="btn-back-catalog">
              <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
              Volver al Catálogo
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl animate-in fade-in duration-500">
      <h1 className="text-3xl md:text-4xl font-bold text-primary tracking-tight mb-8">Finalizar Compra</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Resumen de productos */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="border-border/60 shadow-sm">
            <CardHeader className="bg-muted/30 border-b border-border/40 pb-4">
              <CardTitle className="text-xl">Resumen de tu pedido</CardTitle>
            </CardHeader>
            <CardContent className="p-0 divide-y divide-border/40">
              {items.map((item, index) => (
                <div key={`${item.productId}-${item.type}-${index}`} className="p-4 sm:p-6 flex gap-4 sm:gap-6 items-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-muted flex-shrink-0 overflow-hidden border border-border/50">
                    {item.productImage ? (
                      <img src={item.productImage} alt={item.productName} className="w-full h-full object-cover" />
                    ) : (
                      <ShoppingCart className="w-8 h-8 m-auto text-muted-foreground/30 h-full" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-base sm:text-lg text-foreground line-clamp-2">{item.productName}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Tipo: <span className="font-medium text-foreground">{item.type === "docena" ? "Docena" : "Media Docena"}</span>
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Cantidad: <span className="font-medium text-foreground">{item.quantity}</span>
                    </p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    onClick={() => removeItem(item.productId, item.type)}
                    data-testid={`btn-remove-${item.productId}-${item.type}`}
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Formulario de envío */}
        <div className="lg:col-span-5">
          <Card className="border-primary/20 shadow-md sticky top-24">
            <CardHeader className="bg-primary/5 border-b border-border/40 pb-4">
              <CardTitle className="text-xl text-primary">Detalles de Entrega</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  
                  <FormField
                    control={form.control}
                    name="deliveryMethod"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel className="text-base font-semibold">Tipo de entrega</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-2"
                          >
                            <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-3 cursor-pointer hover:bg-muted/50 transition-colors">
                              <FormControl>
                                <RadioGroupItem value="moto" />
                              </FormControl>
                              <FormLabel className="font-normal cursor-pointer w-full">Envío en moto</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-3 cursor-pointer hover:bg-muted/50 transition-colors">
                              <FormControl>
                                <RadioGroupItem value="correo" />
                              </FormControl>
                              <FormLabel className="font-normal cursor-pointer w-full">Correo</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-3 cursor-pointer hover:bg-muted/50 transition-colors">
                              <FormControl>
                                <RadioGroupItem value="local" />
                              </FormControl>
                              <FormLabel className="font-normal cursor-pointer w-full">Retiro en local</FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  {deliveryMethod === "local" ? (
                    <div className="bg-accent/20 border border-accent/30 rounded-lg p-4 flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-accent-foreground mt-0.5" />
                      <div>
                        <h4 className="font-medium text-foreground">Dirección del local</h4>
                        <p className="text-muted-foreground text-sm mt-1">Dr. Carlos Voss 1950</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nombre completo</FormLabel>
                            <FormControl>
                              <Input placeholder="Juan Pérez" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Dirección</FormLabel>
                            <FormControl>
                              <Input placeholder="Calle Falsa 123" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="locality"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Localidad</FormLabel>
                              <FormControl>
                                <Input placeholder="Ciudad" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="province"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Provincia</FormLabel>
                              <FormControl>
                                <Input placeholder="Buenos Aires" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={form.control}
                        name="zipCode"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Código postal (opcional)</FormLabel>
                            <FormControl>
                              <Input placeholder="1000" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  )}

                  {deliveryMethod === "local" && (
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nombre de quien retira</FormLabel>
                          <FormControl>
                            <Input placeholder="Juan Pérez" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <div className="pt-4 border-t border-border/50">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-lg font-medium text-foreground">Total de unidades</span>
                      <span className="text-2xl font-bold text-primary">{totalItems}</span>
                    </div>

                    <Button type="submit" size="lg" className="w-full text-base bg-[#25D366] hover:bg-[#20bd5a] text-white" data-testid="btn-checkout">
                      <Send className="mr-2 h-5 w-5" />
                      Enviar pedido por WhatsApp
                    </Button>
                    <p className="text-xs text-center text-muted-foreground mt-3">
                      Serás redirigido a WhatsApp para confirmar tu pedido.
                    </p>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}