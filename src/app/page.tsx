import { Button } from "@/components/ui/button";
import Link from "next/link";

// 首页内容，这里引入三个子页面，分别是HeroSection，FeaturesSection，CTASection
// 这三个组件在下面进行定义
export default function Home() {
  return (
    <div
      className="min-h-screen bg-white"
      style={{
        fontFamily: `'Inter', 'Helvetica Neue', Arial, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif`,
      }}
    >
      {/* 引入三个子页面 */}

      {/* 主要区域。包含一个'浏览项目'的按钮，点击后跳转到项目页面 */}
      <HeroSection />
      {/* 无交互，可忽略 */}
      <FeaturesSection />
      {/* 无交互，可忽略 */}
      <CTASection />
    </div>
  );
}

// 头部 Hero 区域
function HeroSection() {
  return (
    <section
      className="flex flex-col items-center justify-center py-24 md:py-36"
      style={{
        fontFamily: `'Inter', 'Helvetica Neue', Arial, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif`,
      }}
    >
      <h1 className="text-5xl md:text-7xl font-extrabold text-black mb-8 tracking-tight">Fair Ticket</h1>
      <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-3xl mx-auto font-medium">
        基于区块链的公平抽签系统，为每一次抽签提供透明可信的保障。
      </p>
      <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
        <Button
          asChild
          size="lg"
          className="bg-black hover:bg-gray-900 text-white px-8 py-6 text-xl min-w-[200px] font-semibold"
        >
          <Link href="/project">浏览项目</Link>
        </Button>
      </div>
    </section>
  );
}

// 单个功能点
function FeatureItem({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="text-center px-2">
      <div className="mb-6 flex justify-center">{icon}</div>
      <h3 className="text-2xl font-semibold mb-4 text-black">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}

// 功能点区域
function FeaturesSection() {
  return (
    <section
      className="py-20 bg-white"
      style={{
        fontFamily: `'Inter', 'Helvetica Neue', Arial, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif`,
      }}
    >
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16 text-black">为什么选择 Fair Ticket</h2>
        <div className="grid md:grid-cols-3 gap-12">
          <FeatureItem
            icon={
              <svg className="w-16 h-16 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            }
            title="安全可靠"
            desc="基于区块链技术，确保抽签过程不可篡改。"
          />
          <FeatureItem
            icon={
              <svg className="w-16 h-16 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            title="公平透明"
            desc="全流程公开透明，每一步都可追溯、可验证。"
          />
          <FeatureItem
            icon={
              <svg className="w-16 h-16 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            }
            title="高效便捷"
            desc="简洁友好的界面，快速完成抽签流程。"
          />
        </div>
      </div>
    </section>
  );
}

// CTA 区域
function CTASection() {
  return (
    <section
      className="py-20 bg-white"
      style={{
        fontFamily: `'Inter', 'Helvetica Neue', Arial, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif`,
      }}
    >
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-8 text-black">准备好开始了吗？</h2>
        <p className="text-xl text-gray-700 mb-12 max-w-2xl mx-auto">
          加入我们，体验由区块链技术驱动的全新公平抽签时代。
        </p>
      </div>
    </section>
  );
}
