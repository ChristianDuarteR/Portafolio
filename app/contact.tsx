import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

export default function Contact() {
  const links = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/christian-javier-duarte-rojas",
      icon: Linkedin,
    },
    {
      name: "GitHub",
      href: "https://github.com/ChristianDuarteR",
      icon: Github,
    },
    {
      name: "Correo",
      href: "mailto:christianjavierduarte@gmail.com",
      icon: Mail,
    },
  ];

  return (
    <div className="contact-links">
      {links.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target={item.name === "Correo" ? undefined : "_blank"}
          rel={item.name === "Correo" ? undefined : "noopener noreferrer"}
          aria-label={item.name}
          className="text-link"
        >
          <item.icon aria-hidden="true" size={16} />
          {item.name}
          <ArrowUpRight aria-hidden="true" size={14} />
        </a>
      ))}
    </div>
  );
}
