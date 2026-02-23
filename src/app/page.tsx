import Link from 'next/link'
import Image from 'next/image'

export default function HomePage() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Hero Section with 3D Background */}
      <section className="relative h-screen flex items-center justify-center perspective">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-green-500/20 to-blue-500/20 animate-gradient bg-300"></div>
        
        {/* 3D Rotating Cube */}
        <div className="absolute right-10 top-20 preserve-3d animate-spin-slow">
          <div className="w-64 h-64 relative preserve-3d">
            {['front', 'back', 'right', 'left', 'top', 'bottom'].map((face, i) => (
              <div
                key={face}
                className={`absolute w-full h-full bg-gradient-to-r from-red-500 to-blue-500 opacity-30 border-2 border-white/20 
                  ${face === 'front' ? 'translate-z-32' : ''}
                  ${face === 'back' ? 'rotate-y-180 translate-z-32' : ''}
                  ${face === 'right' ? 'rotate-y-90 translate-x-32' : ''}
                  ${face === 'left' ? '-rotate-y-90 -translate-x-32' : ''}
                  ${face === 'top' ? 'rotate-x-90 translate-y-32' : ''}
                  ${face === 'bottom' ? '-rotate-x-90 -translate-y-32' : ''}
                `}
              />
            ))}
          </div>
        </div>

        <div className="text-center z-10">
          <h1 className="text-8xl font-bold mb-6 text-rgb animate-rgb">
            ﷽
          </h1>
          <h2 className="text-6xl font-bold mb-4 font-urdu text-white neon-glow">
            پولی ٹیکنیک کالج چنیوٹ
          </h2>
          <p className="text-3xl mb-8 text-gray-300">
            Poly Technical College Chiniot
          </p>
          <p className="text-2xl mb-4 text-rgb">
            إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ
          </p>
          <p className="text-xl mb-8 text-gray-400">
            You alone we worship, and You alone we ask for help
          </p>
          
          <div className="space-x-4">
            <Link
              href="/login"
              className="inline-block px-8 py-4 bg-rgb text-black font-bold rounded-lg hover:scale-110 transition-transform"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="inline-block px-8 py-4 border-2 border-rgb text-white font-bold rounded-lg hover:bg-rgb hover:text-black transition-all"
            >
              Register
            </Link>
          </div>
        </div>
      </section>

      {/* Principal Section */}
      <section className="py-20 px-4 bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-12 text-rgb">Principal's Message</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative group perspective">
              <div className="relative w-80 h-96 mx-auto preserve-3d group-hover:rotate-y-180 transition-transform duration-1000">
                {/* Front */}
                <div className="absolute w-full h-full backface-hidden">
                  <Image
                    src="/n6.jpeg"
                    alt="Principal Adv. Hafiz Dr. Sajid Syed"
                    width={320}
                    height={384}
                    className="rounded-2xl object-cover border-4 border-rgb"
                  />
                </div>
                
                {/* Back */}
                <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 flex items-center justify-center">
                  <p className="text-white text-center font-urdu text-xl">
                    علم حاصل کرو، علم کے ساتھ عمل کرو، اور دوسروں کو سکھاؤ
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-4xl font-bold font-urdu text-white">
                پروفیسر ڈاکٹر ساجد سید
              </h3>
              <h4 className="text-2xl text-rgb">
                Principal | Advocate | Hafiz-e-Quran
              </h4>
              <p className="text-lg text-gray-300 leading-relaxed">
                Welcome to Poly Technical College Chiniot. We are committed to providing quality technical education 
                that combines modern skills with Islamic values. Our mission is to produce skilled professionals who 
                can serve the nation with integrity and excellence.
              </p>
              <p className="text-lg font-urdu text-gray-400">
                پولی ٹیکنیک کالج چنیوٹ میں خوش آمدید۔ ہم جدید مہارتوں کو اسلامی اقدار کے ساتھ ملا کر معیاری تکنیکی 
                تعلیم فراہم کرنے کے لیے پرعزم ہیں۔
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section with 3D Cards */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-12 text-rgb">Our Programs</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Computer Science', icon: '💻', desc: 'Modern computing & programming' },
              { title: 'Engineering', icon: '🔧', desc: 'Practical engineering skills' },
              { title: 'Business', icon: '📊', desc: 'Management & entrepreneurship' },
            ].map((item, i) => (
              <div
                key={i}
                className="card-3d p-8 bg-gray-800/50 rounded-2xl border border-gray-700 hover:border-rgb transition-all group"
              >
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-2 text-rgb">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
                <p className="mt-4 font-urdu text-sm text-gray-500">
                  {item.title === 'Computer Science' ? 'کمپیوٹر سائنس' :
                   item.title === 'Engineering' ? 'انجینئرنگ' : 'بزنس'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}