import Link from "next/link";
import { Star, X, MessageCircle, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="flex items-center space-x-2 text-gray-900 mb-8 md:mb-0">
            <span className="text-xl font-bold">StarLend</span>
          </div>


          <div className="flex items-center space-x-4">
            <Link
              href="#"
              className="text-gray-600 hover:text-[rgb(27,158,238)] transition-colors"
            >
              <X className="h-5 w-5" />
            </Link>
            <Link
              href="#"
              className="text-gray-600 hover:text-[rgb(27,158,238)] transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
            </Link>
            <Link
              href="#"
              className="text-gray-600 hover:text-[rgb(27,158,238)] transition-colors"
            >
              <Send className="h-5 w-5" />
            </Link>
           
          </div>
        </div>
      </div>
    </footer>
  );
}
