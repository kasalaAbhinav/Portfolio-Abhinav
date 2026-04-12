const Footer = () => (
  <footer className="relative py-12 border-t border-border bg-background z-10">
    <div className="container mx-auto px-6 text-center">
      <p className="gradient-text font-bold text-lg mb-2">Abhinav</p>
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Kasala Abhinav. Crafted with passion.
      </p>
    </div>
  </footer>
);

export default Footer;
