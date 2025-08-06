interface FooterProps {
  companyName: string;
  year: number;
}

const FooterSection = ({ companyName, year }: FooterProps) => (
  <footer className="bg-gray-800 text-gray-300 py-6">
    <div className="container mx-auto px-6 text-center">
      <p>&copy; {year} {companyName}. All rights reserved.</p>
    </div>
  </footer>
);

export default FooterSection;
