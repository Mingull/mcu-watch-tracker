import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "./ui/separator";

type HeaderProps = {
	setStore: (store: Record<string, any>) => void;
};
export function Header({ setStore }: HeaderProps) {
	return (
		<header className="flex h-16 shrink-0 items-center gap-2">
			<div className="flex items-center gap-2 px-4">
				<SidebarTrigger />
				<Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-4" />
				<div>
					<div className="text-sm font-semibold tracking-tight">
						MARVEL <span className="text-zinc-500">/</span> WATCH TRACKER
					</div>
					<div className="text-[10px] tracking-[.18em] text-zinc-500">THE CINEMATIC UNIVERSE</div>
				</div>
			</div>
		</header>
	);
}
