
import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Privacy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Privacy Policy - ThumbSavior';
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-20">
        <div className="section-container">
          <div className="max-w-3xl mx-auto glass rounded-2xl p-8 mb-10">
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-6">Privacy Policy</h1>
            <p className="text-muted-foreground mb-8">Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
            
            <div className="prose max-w-none text-foreground">
              <h2 className="text-2xl font-semibold mb-4 mt-8">1. Introduction</h2>
              <p>
                Welcome to ThumbSavior ("we," "us," or "our"). We respect your privacy and are committed to protecting your personal data. 
                This privacy policy explains how we collect, use, and protect any information when you use our YouTube thumbnail downloader service.
              </p>
              
              <h2 className="text-2xl font-semibold mb-4 mt-8">2. Information We Collect</h2>
              <p>
                We collect minimal data to provide our service. The information we may collect includes:
              </p>
              <ul className="list-disc pl-6 mt-4 mb-4 space-y-2">
                <li>YouTube video URLs that you input</li>
                <li>Log data (IP address, browser type, pages visited, time spent on site)</li>
                <li>Device information (operating system, browser type)</li>
              </ul>
              
              <h2 className="text-2xl font-semibold mb-4 mt-8">3. How We Use Your Information</h2>
              <p>
                We use the collected information for the following purposes:
              </p>
              <ul className="list-disc pl-6 mt-4 mb-4 space-y-2">
                <li>To provide and maintain our service</li>
                <li>To detect, prevent, and address technical issues</li>
                <li>To improve our website and your user experience</li>
                <li>To analyze usage patterns and optimize our service</li>
              </ul>
              
              <h2 className="text-2xl font-semibold mb-4 mt-8">4. Cookies and Tracking Technologies</h2>
              <p>
                We use cookies and similar tracking technologies to track activity on our service and hold certain information. 
                Cookies are files with a small amount of data that may include an anonymous unique identifier.
              </p>
              <p className="mt-4">
                You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, 
                if you do not accept cookies, you may not be able to use some portions of our service.
              </p>
              
              <h2 className="text-2xl font-semibold mb-4 mt-8">5. Analytics</h2>
              <p>
                We may use third-party service providers to monitor and analyze the use of our service:
              </p>
              <ul className="list-disc pl-6 mt-4 mb-4 space-y-2">
                <li>Google Analytics</li>
              </ul>
              
              <h2 className="text-2xl font-semibold mb-4 mt-8">6. Security</h2>
              <p>
                The security of your data is important to us, but remember that no method of transmission over the Internet 
                or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, 
                we cannot guarantee its absolute security.
              </p>
              
              <h2 className="text-2xl font-semibold mb-4 mt-8">7. Changes to This Privacy Policy</h2>
              <p>
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
              </p>
              <p className="mt-4">
                You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
              </p>
              
              <h2 className="text-2xl font-semibold mb-4 mt-8">8. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <ul className="list-disc pl-6 mt-4 mb-4 space-y-2">
                <li>By email: support@thumbsavior.com</li>
                <li>By visiting the contact page on our website</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
