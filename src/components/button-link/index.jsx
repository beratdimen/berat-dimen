import Link from "next/link";
import Icon from "@/components/icon";

const variants = {
  primary: "bg-brand text-on-brand hover:bg-ink hover:text-bg",
  secondary: "border-2 border-ink/20 text-ink hover:border-ink",
};

export default function ButtonLink({ href, icon, variant = "primary", className = "", children, ...props }) {
  // Site içi sayfalar için Link; dosya ve dış adresler için düz bağlantı
  const internal = href.startsWith("/") && !href.includes(".");
  const Tag = internal ? Link : "a";
  const external = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <Tag
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-2.5 font-semibold transition-colors ${variants[variant]} ${className}`}
      {...external}
      {...props}
    >
      {icon && <Icon name={icon} />}
      {children}
    </Tag>
  );
}
