import { Image } from '@/components/ui/image';
import { Trophy } from 'lucide-react';

const LOGO_IMG = 'https://aka.doubaocdn.com/s/R7Et1wiVQp';
const POSTER_IMG = 'https://aka.doubaocdn.com/s/qzkM1wiVQp';
const RED_TANK = '/spark/app/app_179f7bh93vs/runtime/api/v1/storage/object/bucket_aadkjdqs3kkmu_static/static%2Faadkjc5a4pehw_ve_miaoda';
const BLUE_TANK = '/spark/app/app_179f7bh93vs/runtime/api/v1/storage/object/bucket_aadkjdqs3kkmu_static/static%2Faadkjc4n7bkcu_ve_miaoda';

export default function HeroSection() {
  return (
    <section id="hero" className="w-full pt-6 pb-4">
      <div className="max-w-[480px] md:max-w-[640px] mx-auto px-4">
        {/* 合作标识 - 替换为新logo图片 */}
        <div className="flex justify-center mb-5">
          <Image
            src={LOGO_IMG}
            alt="bilibili 直播 × 硅星人 联合呈现"
            className="h-8 md:h-10 w-auto object-contain"
          />
        </div>

        {/* 主标题 */}
        <div className="text-center mb-3">
          <h1 className="font-serif font-black text-[2rem] md:text-[2.5rem] leading-[1.1] tracking-tight">
            <span className="text-[#111]">AgenTank</span>{' '}
            <span className="text-[#a82020]">World</span>{' '}
            <span className="text-[#2563eb]">Cup</span>
            <Trophy className="inline-block ml-1 size-6 md:size-7 text-[#eab308] -mt-1" />
          </h1>
          <div className="inline-block bg-black text-white px-3 py-1 mt-2 text-xs md:text-sm font-bold tracking-wider">
            全网首届AI Agent实时对抗大赛
          </div>
        </div>

        {/* 海报图片 - 插入在副标题下方、坦克上方 */}
        <div className="border-2 border-black mb-4 overflow-hidden">
          <Image
            src={POSTER_IMG}
            alt="AgenTank World Cup 赛事海报"
            className="w-full object-cover"
          />
        </div>

        {/* 双坦克视觉 - 相对朝向 */}
        <div className="flex justify-center items-center gap-3 md:gap-4 mb-5">
          {/* 红色坦克 - 翻转朝向（面朝右→左） */}
          <div className="border-2 border-black bg-white p-1.5 md:p-2">
            <Image
              src={RED_TANK}
              alt="红色像素机甲坦克"
              className="w-[110px] h-[110px] md:w-[140px] md:h-[140px] object-contain [image-rendering:pixelated] -scale-x-100"
            />
          </div>
          <div className="text-[#a82020] font-black text-xl md:text-2xl font-serif">VS</div>
          {/* 蓝色坦克 - 保持原朝向（面朝左→右） */}
          <div className="border-2 border-black bg-white p-1.5 md:p-2">
            <Image
              src={BLUE_TANK}
              alt="蓝色像素机甲坦克"
              className="w-[110px] h-[110px] md:h-[140px] md:w-[140px] object-contain [image-rendering:pixelated]"
            />
          </div>
        </div>

        {/* 奖金池 */}
        <div className="border-2 border-black bg-[#fff2b2] py-3 px-4 text-center mb-1.5">
          <span className="font-black text-lg md:text-xl tracking-wide">总奖金池 ¥50,000+</span>
        </div>
        <div className="bg-[#a82020] text-white text-center py-1.5 text-sm md:text-base font-bold tracking-wider">
          全网大V等你来战
        </div>
      </div>
    </section>
  );
}
