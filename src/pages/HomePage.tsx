import { Activity, Map, Truck, Clock, Shield } from 'lucide-react';
import { HeroWithMockup } from '@/components/ui/hero-with-mockup';

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section with Mockup */}
      <HeroWithMockup
        title="ResQ Dispatch System"
        description="Advanced ambulance dispatching solution for emergency medical services. Track your fleet in real-time, respond to incidents faster, and save more lives with intelligent routing."
        primaryCta={{
          text: "Get Started",
          href: "/login",
        }}
        secondaryCta={{
          text: "View Live Map",
          href: "/map",
          icon: <Map className="mr-2 h-4 w-4" />,
        }}
        mockupImages={[
          {
            src: "/images/ambulance-hero.webp",
            alt: "Emergency Call Interface",
            width: 780,
            height: 300,
          },
          { 
            src: "/images/ambulance-1.webp",
            alt: "Ambulance Fleet Management",
            width: 780,
            height: 300,
          },
          {
            src: "/images/ambulance-2.webp",
            alt: "Real-time Analytics Dashboard",
            width: 780,
            height: 300,
          },
          {
            src: "/images/ambulance-3.webp",
            alt: "Performance Metrics",
            width: 780,
            height: 300,
          },
          {
            src: "/images/ambulance-4.webp",
            alt: "Performance Metrics",
            width: 780,
            height: 300,
          },
        ]}
        autoSlideInterval={4000}
      />

      {/* Features Grid */}
      <div className="container mx-auto px-4 ">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-24 max-w-6xl mx-auto">
          <FeatureCard
            icon={<Map className="h-8 w-8" />}
            title="Real-Time Mapping"
            description="Track ambulance locations and incidents on an interactive map with live updates."
          />
          <FeatureCard
            icon={<Activity className="h-8 w-8" />}
            title="Incident Management"
            description="Create, assign, and monitor emergency incidents with detailed patient information."
          />
          <FeatureCard
            icon={<Truck className="h-8 w-8" />}
            title="Fleet Control"
            description="Manage your ambulance fleet, crew assignments, and vehicle maintenance schedules."
          />
          <FeatureCard
            icon={<Clock className="h-8 w-8" />}
            title="Fast Response"
            description="Intelligent ambulance assignment based on proximity and availability."
          />
          <FeatureCard
            icon={<Shield className="h-8 w-8" />}
            title="Secure & Reliable"
            description="Role-based access control and secure data management for your operations."
          />
          <FeatureCard
            icon={<Activity className="h-8 w-8" />}
            title="Analytics Dashboard"
            description="Monitor KPIs, response times, and performance metrics in real-time."
          />
        </div>

        {/* Stats Section */}
        <div className="mt-24 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatItem value="24/7" label="Availability" />
            <StatItem value="<8 min" label="Avg Response" />
            <StatItem value="100%" label="Coverage" />
            <StatItem value="Real-time" label="Updates" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700 mt-20">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-gray-600 dark:text-gray-400">
            © 2025 ResQ Dispatch System. Saving lives through technology.
          </p>
        </div>
      </footer>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
      <div className="text-blue-600 dark:text-blue-400 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
    </div>
  );
};

interface StatItemProps {
  value: string;
  label: string;
}

const StatItem = ({ value, label }: StatItemProps) => {
  return (
    <div>
      <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">{value}</div>
      <div className="text-gray-600 dark:text-gray-400">{label}</div>
    </div>
  );
};
