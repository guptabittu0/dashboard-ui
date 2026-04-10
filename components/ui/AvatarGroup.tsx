import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface AvatarGroupUser {
  name: string;
  image?: string;
}

interface AvatarGroupProps {
  users: AvatarGroupUser[];
  /** Max visible avatars before showing "+N" */
  max?: number;
  /** Avatar size */
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "h-7 w-7 text-[10px]",
  md: "h-8 w-8 text-xs",
  lg: "h-10 w-10 text-sm",
};

const overlapClasses = {
  sm: "-ml-2",
  md: "-ml-2.5",
  lg: "-ml-3",
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function AvatarGroup({
  users,
  max = 4,
  size = "md",
  className,
}: AvatarGroupProps) {
  const visible = users.slice(0, max);
  const overflow = users.length - max;

  return (
    <div className={cn("flex items-center", className)}>
      {visible.map((user, index) => (
        <Tooltip key={index}>
          <TooltipTrigger asChild>
            <Avatar
              className={cn(
                sizeClasses[size],
                "ring-2 ring-background",
                index > 0 && overlapClasses[size]
              )}
            >
              {user.image && <AvatarImage src={user.image} alt={user.name} />}
              <AvatarFallback className="text-[inherit]">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>
          </TooltipTrigger>
          <TooltipContent>{user.name}</TooltipContent>
        </Tooltip>
      ))}
      {overflow > 0 && (
        <Tooltip>
          <TooltipTrigger asChild>
            <div
              className={cn(
                sizeClasses[size],
                overlapClasses[size],
                "flex items-center justify-center rounded-full bg-muted font-medium text-muted-foreground ring-2 ring-background"
              )}
            >
              +{overflow}
            </div>
          </TooltipTrigger>
          <TooltipContent>
            {users
              .slice(max)
              .map((u) => u.name)
              .join(", ")}
          </TooltipContent>
        </Tooltip>
      )}
    </div>
  );
}
