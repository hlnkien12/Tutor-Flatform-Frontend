import { useNavigate, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/features/auth/auth.store'
import { Button } from '@/components/ui/Button'
import { BookOpen, Target, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react'

export function HomePage() {
  const navigate = useNavigate()
  const { user } = useAuthStore()

  // Redirect logged-in users to their respective dashboards
  if (user) {
    if (user.role === 0) return <Navigate to="/admin/dashboard" replace />
    if (user.role === 1) return <Navigate to="/tutor/dashboard" replace />
    if (user.role === 2) return <Navigate to="/tutors" replace />
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-[#0b0d14]">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-brand-100/50 dark:bg-brand-900/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-amber-100/50 dark:bg-amber-900/10 blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
            
            {/* Text Content */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 font-semibold text-sm mb-6 border border-brand-100 dark:border-brand-800/50 shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-brand-600 mr-2 animate-pulse"></span>
                Nền tảng học tập cá nhân hóa số 1
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white tracking-tight leading-[1.15] mb-6">
                Mở khóa tiềm năng với <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-emerald-500">Gia sư thông minh</span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Hệ thống học tập kết nối bạn với những gia sư xuất sắc nhất. Trải nghiệm phương pháp giảng dạy Adaptive Learning tự động điều chỉnh theo tốc độ và năng lực của riêng bạn.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto px-8 h-14 text-base font-bold shadow-lg shadow-brand-600/25 hover:-translate-y-0.5 transition-all"
                  onClick={() => navigate('/tutors')}
                >
                  Tìm gia sư ngay
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="secondary"
                  className="w-full sm:w-auto px-8 h-14 text-base font-bold border-2 border-gray-200 dark:border-gray-800 hover:border-brand-300 dark:hover:border-brand-700 bg-white dark:bg-gray-900 hover:-translate-y-0.5 transition-all"
                  onClick={() => navigate('/register')}
                >
                  Trở thành gia sư
                </Button>
              </div>
              
              <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-sm font-semibold text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-brand-500" /> Học thử miễn phí</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-brand-500" /> Hoàn tiền 100%</div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="lg:col-span-6 mt-16 lg:mt-0 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200/50 dark:border-gray-800 bg-white/50 backdrop-blur-sm p-2 transform hover:scale-[1.02] transition-transform duration-500">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/10 to-amber-400/10 mix-blend-overlay rounded-2xl"></div>
                <img 
                  src="/hero-illustration.png" 
                  alt="Online Learning Illustration" 
                  className="w-full h-auto object-cover rounded-xl shadow-inner"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900/50 border-y border-gray-200/60 dark:border-gray-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">Tại sao chọn Adaptive Tutor?</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">Công nghệ thông minh và mạng lưới giáo viên chất lượng mang đến trải nghiệm học tập vượt trội.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: 'Giáo trình Cá nhân hóa',
                desc: 'Hệ thống AI tự động đánh giá và xây dựng lộ trình học tập tối ưu nhất cho từng học viên.'
              },
              {
                icon: Target,
                title: 'Gia sư Tinh hoa',
                desc: '100% gia sư được kiểm định chặt chẽ về trình độ chuyên môn và kỹ năng sư phạm.'
              },
              {
                icon: ShieldCheck,
                title: 'Thanh toán An toàn',
                desc: 'Giao dịch qua ví điện tử tích hợp, minh bạch học phí và chính sách hoàn tiền rõ ràng.'
              }
            ].map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div key={idx} className="group p-8 rounded-3xl bg-gray-50 hover:bg-white dark:bg-gray-800/40 dark:hover:bg-gray-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 shadow-sm hover:shadow-xl hover:shadow-brand-600/5 transition-all duration-300 hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-2xl bg-brand-100 dark:bg-brand-900/40 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300 text-brand-600 dark:text-brand-400">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">Bắt đầu chỉ với 3 bước</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-brand-200 via-brand-600 to-brand-200 dark:from-brand-900 dark:via-brand-500 dark:to-brand-900 z-0 opacity-30"></div>
            
            {[
              { step: '01', title: 'Khám phá', desc: 'Tìm kiếm hàng ngàn gia sư phù hợp với nhu cầu và ngân sách của bạn.' },
              { step: '02', title: 'Đặt lịch', desc: 'Chọn khung giờ trống và đặt lịch học trực tuyến dễ dàng.' },
              { step: '03', title: 'Học tập', desc: 'Kết nối qua video call và trải nghiệm phương pháp học tập mới.' }
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-white dark:bg-gray-900 border-4 border-brand-100 dark:border-brand-900 flex items-center justify-center mb-6 shadow-xl text-3xl font-black text-brand-600 dark:text-brand-500">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 px-4">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
