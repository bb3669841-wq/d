import Link from "next/link";
import { BookOpen, Camera, Send, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1C2833] text-gray-300 pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6 group inline-flex">
              <div className="bg-[#E67E22] text-white p-1.5 rounded-lg group-hover:rotate-12 transition-transform duration-300">
                <BookOpen size={20} />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">
                Tashkent<span className="text-[#E67E22]">Kids</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Крупнейший независимый каталог частных школ и детских садов Ташкента. Помогаем родителям сделать правильный выбор для будущего их детей.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#E67E22] hover:text-white transition-colors">
                <Camera size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#E67E22] hover:text-white transition-colors">
                <Send size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Разделы</h3>
            <ul className="space-y-3">
              <li><Link href="/catalog?type=school" className="hover:text-[#E67E22] transition-colors">Частные школы</Link></li>
              <li><Link href="/catalog?type=kindergarten" className="hover:text-[#E67E22] transition-colors">Детские сады</Link></li>
              <li><Link href="/catalog" className="hover:text-[#E67E22] transition-colors">Рейтинг заведений</Link></li>
              <li><Link href="/favorites" className="hover:text-[#E67E22] transition-colors">Избранное</Link></li>
              <li><Link href="/compare" className="hover:text-[#E67E22] transition-colors">Сравнение</Link></li>
              <li><Link href="/add" className="hover:text-[#E67E22] transition-colors">Добавить заведение</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Популярные районы</h3>
            <ul className="space-y-3">
              <li><Link href="/catalog?district=Мирзо-Улугбекский" className="hover:text-[#E67E22] transition-colors">Мирзо-Улугбекский</Link></li>
              <li><Link href="/catalog?district=Юнусабадский" className="hover:text-[#E67E22] transition-colors">Юнусабадский</Link></li>
              <li><Link href="/catalog?district=Мирабадский" className="hover:text-[#E67E22] transition-colors">Мирабадский</Link></li>
              <li><Link href="/catalog?district=Шайхантахурский" className="hover:text-[#E67E22] transition-colors">Шайхантахурский</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 text-lg">Контакты</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#E67E22] mt-1 shrink-0" />
                <span className="text-sm">г. Ташкент, ул. Амира Темура, 107Б</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#E67E22] shrink-0" />
                <span className="text-sm">+998 90 123 45 67</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#E67E22] shrink-0" />
                <span className="text-sm">info@tashkentkids.uz</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} TashkentKids. Все права защищены.</p>
          <div className="flex flex-wrap gap-4 items-center">
            <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-white transition-colors">Условия использования</a>
            <Link
              href="/local-admin"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-500 hover:text-gray-300 transition-colors text-xs font-medium border border-white/10"
            >
              🔐 Панель администратора
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
