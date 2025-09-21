import { KaoriVisual } from '@/components/ui/kaori-visual';
import { PublicHeader } from '@/components/layout/public-header';
import { 
  SparklesIcon, 
  ShieldCheckIcon,
  CpuChipIcon,
  WrenchScrewdriverIcon,
  CpuChipIcon as PlatformIcon
} from '@heroicons/react/24/outline';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <PublicHeader logoClickable={false} />

      <main>
        {/* Hero Section */}
        <div className="relative isolate overflow-hidden bg-white dark:bg-gray-900 pt-14">
          <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
            <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#34d399] to-[#065f46] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'}}></div>
          </div>
          <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:flex lg:items-center lg:gap-x-10 lg:px-8">
            <div className="mx-auto max-w-2xl lg:mx-0 lg:flex-shrink-0">
              <h1 className="mt-10 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                The Future of <span className="text-gradient">Personalized Productivity</span> is Here
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                An AI productivity coach you can talk to. It doesn't just manage your tasks—it learns your unique patterns and adapts your plan based on how you feel and what you actually get done.
              </p>
              <div className="mt-10 flex items-center gap-x-6">
                <a href="/register" className="rounded-md bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                  Get Started Now
                </a>
              </div>
            </div>
            <div className="mt-16 lg:mt-0 lg:flex-shrink-0 lg:flex-grow">
              <KaoriVisual />
            </div>
          </div>
        </div>

        {/* Differentiators Section */}
        <div className="bg-white dark:bg-gray-900 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
              <h2 className="text-base font-semibold leading-7 text-emerald-600">Your Advantage</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Why Kriyzen is Different</p>
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">We're building the foundation for the future of human-AI collaboration in personal optimization.</p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
                <div className="relative pl-16">
                  <dt className="text-base font-semibold leading-7 text-gray-900 dark:text-white">
                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600">
                      <ShieldCheckIcon className="h-6 w-6 text-white" />
                    </div>
                    Unrivalled Privacy-First AI
                  </dt>
                  <dd className="mt-2 text-base leading-7 text-gray-600 dark:text-gray-300">Kriyzen is engineered with a privacy moat. By leveraging powerful on-device processing, your most sensitive productivity and mood data can remain on your device, where it belongs.</dd>
                </div>
                <div className="relative pl-16">
                  <dt className="text-base font-semibold leading-7 text-gray-900 dark:text-white">
                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600">
                      <CpuChipIcon className="h-6 w-6 text-white" />
                    </div>
                    Advanced Behavioral Adaptation
                  </dt>
                  <dd className="mt-2 text-base leading-7 text-gray-600 dark:text-gray-300">Our system doesn't just track tasks; it actively learns the optimal strategies that work for you, providing adaptive recommendations based on your mood, energy, and success patterns.</dd>
                </div>
                <div className="relative pl-16">
                  <dt className="text-base font-semibold leading-7 text-gray-900 dark:text-white">
                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600">
                      <WrenchScrewdriverIcon className="h-6 w-6 text-white" />
                    </div>
                    More Than a Tool—A True Coach
                  </dt>
                  <dd className="mt-2 text-base leading-7 text-gray-600 dark:text-gray-300">While others offer simple Q&A, Kriyzen builds an ongoing, personalized relationship. It understands when to gently guide or encourage, adapting its style to your life.</dd>
                </div>
                <div className="relative pl-16">
                  <dt className="text-base font-semibold leading-7 text-gray-900 dark:text-white">
                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600">
                      <PlatformIcon className="h-6 w-6 text-white" />
                    </div>
                    A Platform Built for the Future
                  </dt>
                  <dd className="mt-2 text-base leading-7 text-gray-600 dark:text-gray-300">Built on a secure and scalable architecture, Kriyzen is designed to grow with you, incorporating tomorrow's technologies to continually enhance your productivity journey.</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>


        {/* Final CTA Section */}
        <div className="relative isolate overflow-hidden bg-gray-900 px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to Transform Your Productivity?</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">Stop fighting your to-do list and start thriving with an intelligent coach that adapts to you. Experience the power of mood-aware planning and privacy-first AI.</p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a href="/register" className="rounded-md bg-emerald-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
              Ready to Try?
            </a>
            <a href="/pricing" className="rounded-md bg-transparent border border-white px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-white hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              View Plans
            </a>
          </div>
          <svg viewBox="0 0 1024 1024" className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]" aria-hidden="true">
            <circle cx="512" cy="512" r="512" fill="url(#8d958450-c69f-4251-94bc-4e091a323369)" fillOpacity="0.7" />
            <defs><radialGradient id="8d958450-c69f-4251-94bc-4e091a323369"><stop stopColor="#059669" /><stop offset="1" stopColor="#34d399" /></radialGradient></defs>
          </svg>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-32" aria-labelledby="footer-heading">
        <h2 id="footer-heading" className="sr-only">Footer</h2>
        <div className="mx-auto max-w-7xl px-6 pb-8 lg:px-8">
          <div className="border-t border-gray-900/10 dark:border-gray-700/10 pt-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Product</h3>
                <ul className="space-y-3">
                  <li><a href="/pricing" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Plans & Pricing</a></li>
                  <li><a href="/features" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Features</a></li>
                  <li><a href="/security" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Security</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Support</h3>
                <ul className="space-y-3">
                  <li><a href="/help" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Help Center</a></li>
                  <li><a href="/help/contact" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Contact Support</a></li>
                  <li><a href="/status" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">System Status</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Company</h3>
                <ul className="space-y-3">
                  <li><a href="/about" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">About Us</a></li>
                  <li><a href="/blog" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Blog</a></li>
                  <li><a href="/careers" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Careers</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Legal</h3>
                <ul className="space-y-3">
                  <li><a href="/privacy" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Privacy Policy</a></li>
                  <li><a href="/terms" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Terms of Service</a></li>
                  <li><a href="/cookies" className="text-sm text-gray-600 dark:text-gray-400 hover:text-emerald-600">Cookie Policy</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-900/10 dark:border-gray-700/10 pt-8">
              <p className="text-xs leading-5 text-gray-500 dark:text-gray-400">&copy; 2025 Kriyzen. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}