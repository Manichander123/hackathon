import { Layout } from '@/components/Layout';
import { Target, TrendingUp, Shield, Zap } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Target,
      title: 'Smart Goal Setting',
      description: 'Describe your financial goals in plain language and let our AI create personalized savings plans.',
    },
    {
      icon: TrendingUp,
      title: 'Track Progress',
      description: 'Monitor your journey with beautiful charts and insights that keep you motivated.',
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your financial data is encrypted and protected with industry-standard security.',
    },
    {
      icon: Zap,
      title: 'Instant Insights',
      description: 'Get real-time recommendations and adjustments to stay on track with your goals.',
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
              About SmartGoal
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We're on a mission to make financial goal-setting simple, intelligent, and accessible to everyone.
            </p>
          </div>

          {/* Mission Statement */}
          <div className="max-w-4xl mx-auto mb-20">
            <div className="bg-card rounded-2xl shadow-lg p-8 md:p-12 border border-border">
              <h2 className="text-3xl font-bold mb-4 text-foreground">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                SmartGoal was created to bridge the gap between financial aspirations and actionable plans. 
                We believe that everyone deserves the tools to achieve their dreams, whether it's buying a home, 
                starting a business, or planning for retirement.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                By combining natural language processing with intelligent financial planning, we've made it 
                easier than ever to turn your goals into reality.
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
              Why Choose SmartGoal?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="bg-card rounded-xl shadow-md p-6 border border-border hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-gradient-primary">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2 text-foreground">
                          {feature.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Team Section */}
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">Built with Passion</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              SmartGoal is developed by a team of financial experts and technology enthusiasts 
              who are passionate about helping people achieve their financial goals. We're constantly 
              improving our platform based on user feedback and the latest in financial technology.
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="/auth"
                className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-gradient-primary text-white font-semibold hover:opacity-90 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Get Started Today
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 rounded-lg border-2 border-primary text-primary font-semibold hover:bg-primary/10 transition-all duration-200"
              >
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default About;
