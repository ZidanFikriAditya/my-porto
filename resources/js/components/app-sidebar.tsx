import { Link, usePage } from '@inertiajs/react';
import {
    LayoutGrid,
    User,
    FolderKanban,
    Briefcase,
    GraduationCap,
    Sparkles,
    Mail,
    Globe,
    Search,
    CreditCard,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/admin/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Profile & Hero',
        href: '/admin/profile',
        icon: User,
    },
    {
        title: 'Projects',
        href: '/admin/projects',
        icon: FolderKanban,
    },
    {
        title: 'Payment Methods',
        href: '/admin/payment-methods',
        icon: CreditCard,
    },
    {
        title: 'Experience',
        href: '/admin/experiences',
        icon: Briefcase,
    },
    {
        title: 'Education',
        href: '/admin/educations',
        icon: GraduationCap,
    },
    {
        title: 'Skills',
        href: '/admin/skills',
        icon: Sparkles,
    },
    {
        title: 'SEO & Social',
        href: '/admin/seo',
        icon: Search,
    },
    {
        title: 'Inquiries',
        href: '/admin/inquiries',
        icon: Mail,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'View Live Portfolio',
        href: '/',
        icon: Globe,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/admin/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
