export const metadata = {
  title: 'AI Todo Chatbot - Phase III',
  description: 'AI-powered todo management with OpenAI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
