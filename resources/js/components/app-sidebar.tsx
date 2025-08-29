import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { 
    BookOpen, 
    Folder, 
    LayoutGrid,
    Target,
    Video,
    MessageSquare,
    Handshake,
    Image,
    Calculator,
    TrendingUp,
    Package,
    MapPin,
    Sparkles
} from 'lucide-react';


const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
];

const aiToolsNavItems: NavItem[] = [
    {
        title: 'Landing Page Generator',
        href: '/ai-tools/landing-page',
        icon: Target,
    },
    {
        title: 'VEO 3 Prompter',
        href: '/ai-tools/veo3-prompt',
        icon: Video,
    },
    {
        title: 'WA Testimonial Generator',
        href: '/ai-tools/wa-testimonial',
        icon: MessageSquare,
    },
    {
        title: 'Affiliate Script Generator',
        href: '/ai-tools/affiliate-script',
        icon: Handshake,
    },
    {
        title: 'Ads Image Generator',
        href: '/ai-tools/ads-image',
        icon: Image,
    },
];

const businessNavItems: NavItem[] = [
    {
        title: 'Kalkulator HPP Otomatis',
        href: '/business/hpp-calculator',
        icon: Calculator,
    },
    {
        title: 'Rekap Penjualan',
        href: '/business/sales',
        icon: TrendingUp,
    },
    {
        title: 'Manajemen Stok',
        href: '/business/products',
        icon: Package,
    },
    {
        title: 'Peta Cuan Lokasi',
        href: '/business/location-analysis',
        icon: MapPin,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: Folder,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <div className="flex items-center space-x-2">
                                    <div className="text-2xl">🚀</div>
                                    <div>
                                        <div className="font-semibold">AI Marketing Tools</div>
                                        <div className="text-xs text-muted-foreground">UMKM Digital Assistant</div>
                                    </div>
                                </div>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
                
                {/* AI Marketing Tools Section */}
                <div className="px-2 py-0">
                    <div className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-sidebar-foreground/70">
                        <Sparkles className="h-4 w-4" />
                        <span>AI Marketing Tools</span>
                    </div>
                    <div className="space-y-1">
                        {aiToolsNavItems.map((item) => (
                            <SidebarMenuButton key={item.title} asChild size="sm" className="pl-8">
                                <Link href={item.href} prefetch>
                                    {item.icon && <item.icon className="h-4 w-4" />}
                                    <span className="text-xs">{item.title}</span>
                                </Link>
                            </SidebarMenuButton>
                        ))}
                    </div>
                </div>

                {/* Business Management Section */}
                <div className="px-2 py-0 mt-4">
                    <div className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-sidebar-foreground/70">
                        <TrendingUp className="h-4 w-4" />
                        <span>Business Management</span>
                    </div>
                    <div className="space-y-1">
                        {businessNavItems.map((item) => (
                            <SidebarMenuButton key={item.title} asChild size="sm" className="pl-8">
                                <Link href={item.href} prefetch>
                                    {item.icon && <item.icon className="h-4 w-4" />}
                                    <span className="text-xs">{item.title}</span>
                                </Link>
                            </SidebarMenuButton>
                        ))}
                    </div>
                </div>
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}