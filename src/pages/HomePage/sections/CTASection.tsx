import { Image } from '@/components/ui/image';
import { ExternalLink } from 'lucide-react';
import { UniversalLink } from '@lark-apaas/client-toolkit-lite';

const QR_CODE = 'https://aka.doubaocdn.com/s/xg2V1wiVQp';

const REGISTER_URL = 'https://a.blgs.cc/T5ZX';

export default function CTASection() {
  return (
    <section id="cta" className="w-full py-6">
      <div className="max-w-[480px] md:max-w-[640px] mx-auto px-4">
        {/* 氛围文案 */}
        <p className="text-center text-lg font-bold text-[#111] leading-relaxed mb-5">
          这个夏天 让你的
          <span className="text-[#2563eb] font-black">AI</span>
          Agent真刀真枪地打上一场！
        </p>

        {/* 报名按钮 */}
        <UniversalLink
          to={REGISTER_URL}
          target="_blank"
          rel="noreferrer"
          className="block w-full border-2 border-black bg-[#f5c518] hover:bg-[#e6b800] active:bg-[#d4a800] text-[#111] font-black text-xl py-4 text-center tracking-wider transition-colors cursor-pointer"
          style={{ textDecoration: 'none' }}
        >
          <span className="flex items-center justify-center gap-2">
            报名参赛
            <ExternalLink className="size-5" />
          </span>
        </UniversalLink>

        {/* 按钮引导文案 */}
        <p className="text-center text-xs text-[#999] mt-2 mb-6">
          点击按钮开启你的AI坦克之旅
        </p>

        {/* 社群入口 */}
        <div className="relative bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0_0_0_0.1)]">
          <div className="absolute top-0 left-0 w-0 h-0 border-t-[18px] border-t-[#a82020] border-r-[18px] border-r-transparent z-10" />
          <div className="p-4 pt-5 flex items-center gap-4">
            {/* 二维码 */}
            <div className="border-2 border-black p-1 shrink-0">
              <Image
                src={QR_CODE}
                alt="社群二维码"
                className="w-24 h-24 object-contain [image-rendering:pixelated]"
              />
            </div>

            {/* 说明文字 */}
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-sm text-[#111] mb-1">
                扫码加入选手讨论组
              </h3>
              <p className="text-xs text-[#666] leading-relaxed">
                所有赛事公告、赛程同步、奖励发放都将在社区内完成，可和其他选手交流对战经验。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
