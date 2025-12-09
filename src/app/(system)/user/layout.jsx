import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar"; // Import komponen yang tadi dibuat
import { Separator } from "@/components/ui/separator";

export default function DashboardLayout({ children }) {
  return (
    <SidebarProvider>
      {/* 1. Pasang AppSidebar Disini */}
      <AppSidebar />
      
      {/* 2. SidebarInset adalah area konten utama */}
      <SidebarInset className="bg-[#F8F9FC] overflow-x-hidden">
        
        {/* HEADER ATAS (NAVBAR) */}
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 sticky top-0 bg-white/80 backdrop-blur-md z-10 border-b border-gray-200 px-4">
          <div className="flex items-center gap-2">
            {/* Tombol Trigger untuk buka/tutup sidebar */}
            <SidebarTrigger className="-ml-1 text-gray-500 hover:text-[#F04E30]" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            
            {/* Breadcrumb / Title */}
            <div>
                 <h1 className="text-sm font-bold text-gray-800">Dashboard</h1>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="flex flex-1 flex-col gap-4 p-4 md:p-8 pt-0">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}