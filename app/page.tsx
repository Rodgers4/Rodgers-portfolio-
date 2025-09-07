import { motion } from "framer-motion"; import { Button } from "@/components/ui/button"; import { Card, CardContent } from "@/components/ui/card";

export default function Portfolio() { return ( <div className="min-h-screen bg-gray-900 text-white"> {/* Header */} <header className="p-6 text-center border-b border-gray-700"> <h1 className="text-4xl font-bold">Rodgers Onyango</h1> <p className="text-gray-400 mt-2">Bot Developer | Egerton University | Kisumu, Kenya</p> </header>

{/* Hero Section */}
  <section className="flex flex-col items-center justify-center py-20">
    <motion.h2
      className="text-5xl font-extrabold mb-6"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      Welcome to My World 🚀
    </motion.h2>
    <motion.p
      className="text-lg text-gray-300 max-w-xl text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 1 }}
    >
      I am Rodgers Onyango, a passionate bot developer from Kisumu, Kenya.
      I build smart bots like <span className="text-green-400">QUEEN BELLA</span> and <span className="text-blue-400">TOXIC LOVER</span>, blending creativity and technology.
    </motion.p>
  </section>

  {/* About Section */}
  <section className="px-6 py-16 bg-gray-800">
    <h2 className="text-3xl font-bold mb-6 text-center">About Me</h2>
    <p className="text-gray-300 max-w-2xl mx-auto text-center">
      My name is Rodgers Onyango. I come from Kisumu, Kenya and I study at Egerton University. 
      My dream is to uplift my family’s livelihood and to create impactful technology through automation and AI-driven bots.
    </p>
  </section>

  {/* Projects Section */}
  <section className="px-6 py-16">
    <h2 className="text-3xl font-bold mb-10 text-center">My Projects</h2>
    <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold mb-2">QUEEN BELLA</h3>
          <p className="text-gray-400 mb-4">
            A WhatsApp bot built with Venom-bot. It views statuses, reacts in real-time, simulates typing, and runs custom commands.
          </p>
          <Button variant="outline">View on GitHub</Button>
        </CardContent>
      </Card>

      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold mb-2">TOXIC LOVER</h3>
          <p className="text-gray-400 mb-4">
            A Facebook Messenger bot that uses AI (GPT, Gemini, Groq, Pawan) to engage in smart conversations with users.
          </p>
          <Button variant="outline">Visit Channel</Button>
        </CardContent>
      </Card>
    </div>
  </section>

  {/* Contact Section */}
  <section className="px-6 py-16 bg-gray-800">
    <h2 className="text-3xl font-bold mb-6 text-center">Contact</h2>
    <div className="text-center space-y-3">
      <p>📌 WhatsApp Channel: <a href="https://whatsapp.com/channel/0029VbBH9IGCnA7l7rdZlB0e" className="text-green-400">Join Here</a></p>
      <p>💻 GitHub: <a href="https://github.com/Rodgers4" className="text-blue-400">github.com/Rodgers4</a></p>
    </div>
  </section>

  {/* Footer */}
  <footer className="p-6 text-center border-t border-gray-700">
    <p className="text-gray-500">POWERED BY RODGERS</p>
  </footer>
</div>

); }
