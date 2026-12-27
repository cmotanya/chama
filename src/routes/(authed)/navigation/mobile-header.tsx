import { getInitials } from "#/lib/utils";
import {
  faBell,
  faEye,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "@tanstack/react-router";

export function AuthedMobileHeader({ userName }: { userName: string }) {
  return (
    <header className="sticky top-0 z-50 flex justify-between border-b p-3 shadow-md">
      <Link
        to="/dashboard"
        className="text-muted-foreground flex items-center font-bold uppercase"
      >
        {" "}
        Chamaplus
      </Link>

      <div className="flex shrink-0 items-center gap-2.5">
        <button>
          {" "}
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            aria-hidden="true"
            className="text-muted-foreground"
          />{" "}
        </button>

        <div className="bg-muted flex items-center gap-4 rounded-3xl px-2 py-1.5">
          <button className="">
            {" "}
            <FontAwesomeIcon icon={faEye} />{" "}
          </button>

          <button>
            {" "}
            <FontAwesomeIcon icon={faBell} />{" "}
          </button>
        </div>

        <div className="border-border border-l pl-2">
          <Link
            to="/profile"
            aria-label={`${userName} profile`}
            className="bg-primary-surface ring-primary/50 ring-offset-background border-primary/20 flex items-center justify-center rounded-full border px-0.75 py-1 ring-[1.5px] ring-offset-2"
          >
            <span className="text-primary text-sm font-extrabold">
              {getInitials(userName)}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
