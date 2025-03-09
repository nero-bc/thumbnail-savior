
import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Terms = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Terms of Service - ThumbSavior';
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-20">
        <div className="section-container">
          <div className="max-w-3xl mx-auto glass rounded-2xl p-8 mb-10">
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-6">Terms of Service</h1>
            <p className="text-muted-foreground mb-8">Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
            
            <div className="prose max-w-none text-foreground">
              <h2 className="text-2xl font-semibold mb-4 mt-8">1. Introduction</h2>
              <p>
                Welcome to ThumbSavior. These Terms of Service ("Terms") govern your use of our website and YouTube thumbnail downloader service.
                By accessing or using our service, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access the service.
              </p>
              
              <h2 className="text-2xl font-semibold mb-4 mt-8">2. Use of the Service</h2>
              <p>
                ThumbSavior provides a service that allows users to download thumbnails from YouTube videos. 
                By using our service, you agree to use it only for lawful purposes and in accordance with these Terms.
              </p>
              <p className="mt-4">
                You agree not to use the service:
              </p>
              <ul className="list-disc pl-6 mt-4 mb-4 space-y-2">
                <li>In any way that violates any applicable national or international law or regulation</li>
                <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
                <li>To transmit any material that contains software viruses or any other computer code designed to interrupt, destroy, or limit the functionality of any computer software or hardware</li>
                <li>To conduct any systematic or automated data collection activities</li>
              </ul>
              
              <h2 className="text-2xl font-semibold mb-4 mt-8">3. Intellectual Property</h2>
              <p>
                The thumbnails downloaded through our service are the intellectual property of their respective owners. 
                Our service only provides a technical means to access publicly available thumbnail images.
              </p>
              <p className="mt-4">
                The service itself, including its original content, features, and functionality, is owned by ThumbSavior and is protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
              </p>
              
              <h2 className="text-2xl font-semibold mb-4 mt-8">4. Disclaimer</h2>
              <p>
                Your use of the service is at your sole risk. The service is provided on an "AS IS" and "AS AVAILABLE" basis. 
                The service is provided without warranties of any kind, whether express or implied, including, but not limited to, 
                implied warranties of merchantability, fitness for a particular purpose, non-infringement, or course of performance.
              </p>
              <p className="mt-4">
                ThumbSavior does not warrant that a) the service will function uninterrupted, secure or available at any particular time or location; 
                b) any errors or defects will be corrected; c) the service is free of viruses or other harmful components; or d) the results of using the service will meet your requirements.
              </p>
              
              <h2 className="text-2xl font-semibold mb-4 mt-8">5. Limitation of Liability</h2>
              <p>
                In no event shall ThumbSavior, nor its directors, employees, partners, agents, suppliers, or affiliates, 
                be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, 
                loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the service.
              </p>
              
              <h2 className="text-2xl font-semibold mb-4 mt-8">6. Changes to Terms</h2>
              <p>
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. 
                If a revision is material, we will try to provide at least 30 days' notice prior to any new terms taking effect. 
                What constitutes a material change will be determined at our sole discretion.
              </p>
              <p className="mt-4">
                By continuing to access or use our service after those revisions become effective, you agree to be bound by the revised terms. 
                If you do not agree to the new terms, please stop using the service.
              </p>
              
              <h2 className="text-2xl font-semibold mb-4 mt-8">7. Contact Us</h2>
              <p>
                If you have any questions about these Terms, please contact us at:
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

export default Terms;
