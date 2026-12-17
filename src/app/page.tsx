import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import CurrentChapter from "@/components/CurrentChapter";
import Beliefs from "@/components/Beliefs";
import BlogHighlights from "@/components/BlogHighlights";
import Timeline from "@/components/Timeline";
import Projects from "@/components/Projects";
import Ecosystem from "@/components/Ecosystem";
import Contact from "@/components/Contact";
import ChatBot from "@/components/ChatBot";
import JsonLd from "@/components/JsonLd";
import { EchoProvider } from "@/lib/echo-context";

export default function Home() {
  return (
    <EchoProvider>
      <JsonLd />
      <main className="relative">
        <Nav />
        <Hero />
        <Story />
        <Timeline />
        <CurrentChapter />
        <Beliefs />
        <BlogHighlights />
        <Projects />
        <Ecosystem />
        <Contact />
        <ChatBot />
      </main>
    </EchoProvider>
  );
}
