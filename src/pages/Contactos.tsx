import { useEffect, useState } from "react";
import { sanityClient } from "@/lib/sanity";
import { SanityContact } from "@/lib/sanityTypes";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Contactos() {
  const [contact, setContact] = useState<SanityContact | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const query = `*[_type == "contact"][0]{ address, description, googleMapsEmbedUrl }`;
        const data = await sanityClient.fetch(query);
        setContact(data);
      } catch (err) {
        console.error("Error fetching contact info:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchContact();
  }, []);

  const defaultAddress = "Dr. Carlos Voss 1950";
  const defaultEmbed = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.016713576882!2d-58.3815704!3d-34.6037389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4aa9f0a6da5edb%3A0x11be22f1c8414!2sBuenos%20Aires%2C%20CABA!5e0!3m2!1sen!2sar!4v1700000000000!5m2!1sen!2sar";

  const address = contact?.address || defaultAddress;
  const description = contact?.description || "Tienda de artículos importados de primera calidad.";
  const mapUrl = contact?.googleMapsEmbedUrl || defaultEmbed;

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl animate-in fade-in duration-500">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight mb-4">Contactos</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Estamos aquí para ayudarte. Visítanos o contáctanos por nuestros canales oficiales.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          <Card className="border-border/50 shadow-sm overflow-hidden group">
            <div className="h-2 bg-accent w-full"></div>
            <CardContent className="p-6 sm:p-8">
              {loading ? (
                <div className="space-y-4">
                  <Skeleton className="h-8 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-foreground mb-4">Sobre nosotros</h2>
                  <p className="text-muted-foreground leading-relaxed text-lg mb-8">
                    {description}
                  </p>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-full text-primary">
                        <MapPin className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground text-lg">Ubicación</h3>
                        <p className="text-muted-foreground mt-1">{address}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-full text-primary">
                        <Phone className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground text-lg">WhatsApp</h3>
                        <p className="text-muted-foreground mt-1">+54 9 11 6473-0523</p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="border-border/50 shadow-sm overflow-hidden h-full min-h-[400px] flex flex-col">
          <CardContent className="p-0 flex-1 relative">
            {loading ? (
              <Skeleton className="absolute inset-0 h-full w-full" />
            ) : (
              <iframe
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[20%] contrast-[1.1] opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                title="Ubicación en mapa"
              ></iframe>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}