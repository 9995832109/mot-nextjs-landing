import './globals.css';

export const metadata = {
  title: 'Moms on Teaching — Online Tutoring for Kerala & Gulf NRI Families',
  description: 'Expert teacher-moms for KG to Grade 12. CBSE, ICSE, IGCSE & Kerala State Board. Serving families in Kerala and across the Gulf.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
