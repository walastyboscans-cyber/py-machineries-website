import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Wrench, Truck, Factory, Phone } from "lucide-react";

export default function PyMachineriesSite() {
  const products = [
    { name: "Excavators", desc: "Heavy‑duty excavators for mining and construction projects." },
    { name: "Concrete Mixers", desc: "Reliable mixers for building and infrastructure work." },
    { name: "Bulldozers", desc: "Powerful bulldozers designed for tough terrain." },
    { name: "Generators", desc: "Industrial generators for dependable power supply." }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero */}
      <section className="bg-white py-20 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          PY Machineries
        </motion.h1>
        <p className="max-w-2xl mx-auto text-lg mb-8">
          Reliable industrial and construction machinery solutions for
          businesses. We supply, maintain, and support high‑performance
          equipment.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Button className="rounded-2xl px-8 py-6 text-lg">Request Quote</Button>
          <a href="https://wa.me/233000000000" target="_blank">
            <Button className="rounded-2xl px-8 py-6 text-lg flex gap-2 items-center">
              <Phone size={18} /> WhatsApp Us
            </Button>
          </a>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-12">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-6 text-center">
              <Factory className="mx-auto mb-4" size={36} />
              <h3 className="text-xl font-semibold mb-2">Machinery Supply</h3>
              <p>
                We provide high-quality industrial and construction machines
                from trusted global manufacturers.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-6 text-center">
              <Wrench className="mx-auto mb-4" size={36} />
              <h3 className="text-xl font-semibold mb-2">Maintenance</h3>
              <p>
                Professional servicing and repair to keep your equipment
                operating efficiently.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-6 text-center">
              <Truck className="mx-auto mb-4" size={36} />
              <h3 className="text-xl font-semibold mb-2">Equipment Leasing</h3>
              <p>
                Flexible machinery leasing options for contractors and
                businesses of all sizes.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Product Catalog */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-12">Machinery Catalog</h2>

          <div className="grid md:grid-cols-4 gap-6">
            {products.map((p, i) => (
              <Card key={i} className="rounded-2xl shadow-md">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
                  <p className="text-sm mb-4">{p.desc}</p>
                  <Button className="w-full">Request Price</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">About PY Machineries</h2>
          <p className="text-lg">
            PY Machineries is dedicated to delivering reliable heavy-duty
            equipment and technical expertise to help businesses operate
            efficiently. Our focus is quality machinery, dependable service,
            and long‑term partnerships with our clients.
          </p>
        </div>
      </section>

      {/* Quote Form */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-10">Request a Quote</h2>

          <div className="space-y-4">
            <Input placeholder="Your Name" />
            <Input placeholder="Email" />
            <Input placeholder="Phone Number" />
            <Textarea placeholder="Describe the machinery you need" />
            <Button className="w-full py-6 text-lg">Submit Request</Button>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-6">Contact Us</h2>
        <p className="mb-4">Phone / WhatsApp: +233 XXX XXX XXX</p>
        <p>Email: sales@pymachineries.com</p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        <p>© {new Date().getFullYear()} PY Machineries. All rights reserved.</p>
      </footer>
    </div>
  );
}
