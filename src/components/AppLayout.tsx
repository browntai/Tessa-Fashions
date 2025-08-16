
'use client';

import { useIsMobile } from '@/hooks/use-mobile';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { TessaFashionsLogo } from '@/components/TessaFashionsLogo';
import { UserNav } from '@/components/UserNav';
import { LayoutDashboard, ShoppingCart, Scissors, Shirt, User, Users } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { UserRole } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PanelLeft } from 'lucide-react';

interface AppLayoutProps {
  children: React.ReactNode;
  role: UserRole;
  defaultOpen?: boolean;
}

const navItems = {
  admin: [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/clothing', label: 'Clothing', icon: Shirt },
    { href: '/admin/sales', label: 'Sales', icon: ShoppingCart },
    { href: '/admin/users', label: 'Users', icon: Users },
  ],
  'sales-manager': [
    { href: '/sales-manager', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/sales-manager/record-sale', label: 'Record Sale', icon: ShoppingCart },
  ],
  tailor: [
    { href: '/tailor', label: 'Dashboard', icon: LayoutDashboard },
  ],
};

const allNavItems = [
    ...navItems.admin,
    ...navItems['sales-manager'],
    ...navItems.tailor,
    { href: '/profile', label: 'Profile', icon: User }
];


export function AppLayout({ children, role, defaultOpen = true }: AppLayoutProps) {
  const isMobile = useIsMobile();
  const pathname = usePathname();

  const currentNavItems = navItems[role] || [];
  
  const getPageLabel = () => {
    // Exact match first
    const exactMatch = allNavItems.find(item => item.href === pathname);
    if (exactMatch) return exactMatch.label;

    // Then check for prefix match for nested pages
    const item = allNavItems.find(item => pathname.startsWith(item.href) && item.href !== '/');
    if (item) return item.label;

    if (pathname.startsWith('/admin/clothing')) return 'Clothing';
    if (pathname.startsWith('/admin/sales')) return 'Sales';
    if (pathname.startsWith('/admin/record-sale')) return 'Record Sale';
    if (pathname.startsWith('/sales-manager/record-sale')) return 'Record Sale';

    return 'Dashboard';
  }

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <div className="flex min-h-screen">
        <Sidebar collapsible="icon">
          <SidebarHeader>
             <div className="flex items-center gap-2">
                <TessaFashionsLogo className="w-8 h-8" />
                <span className="font-headline text-xl font-bold group-data-[collapsible=icon]:hidden">Tessa Fashions</span>
             </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {currentNavItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(item.href)}
                    tooltip={{ children: item.label, side: 'right' }}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
           <SidebarHeader>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton
                        asChild
                        isActive={pathname.startsWith('/profile')}
                        tooltip={{ children: "Profile", side: 'right' }}
                    >
                        <Link href="/profile">
                        <User />
                        <span>Profile</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
           </SidebarHeader>
        </Sidebar>
        <SidebarInset className="flex flex-col">
          <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
            <div className="flex items-center gap-2">
                <SidebarTrigger>
                  <PanelLeft className="w-5 h-5" />
                  <span className="sr-only">Toggle Sidebar</span>
                </SidebarTrigger>
              <h1 className="text-xl font-semibold font-headline">
                {getPageLabel()}
              </h1>
            </div>
            <UserNav />
          </header>
          <main className="flex-1 overflow-auto p-4 sm:p-6">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
