// One icon family for the whole site: Phosphor, light weight. Names kept short and stable.
import type { ComponentType } from "react";
import {
  ArrowLeft as PArrowLeft, ArrowRight as PArrowRight, ArrowUpRight as PArrowUpRight, ArrowsLeftRight, ArrowsOut, Baby as PBaby, Bank, Barbell, Buildings,
  Building as PBuilding, CalendarCheck as PCalendarCheck, Car as PCar, Check as PCheck, Clock as PClock, DownloadSimple, EnvelopeSimple, GameController, Handshake as PHandshake,
  Heart as PHeart, House, CurrencyInr, ListChecks as PListChecks, Lock as PLock, MapPin as PMapPin, MapTrifold, List as PList, WhatsappLogo, Phone as PPhone, PhoneCall as PPhoneCall,
  Plus as PPlus, MagnifyingGlass, PaperPlaneTilt, ShareNetwork, ShieldCheck as PShieldCheck, SlidersHorizontal as PSliders, Trash, Tree, SwimmingPool, X as PX, Lightning,
  ArrowUp as PArrowUp, ArrowDown as PArrowDown, PersonSimpleRun, SpinnerGap, Rows, SquaresFour, Minus as PMinus, Briefcase as PBriefcase, Elevator,
} from "@phosphor-icons/react/dist/ssr";
import type { IconProps } from "@phosphor-icons/react";

export type IconType = ComponentType<IconProps>;
const L = (I: IconType): IconType => function Icon(p) { return <I weight="light" {...p} />; };

export const ArrowLeft = L(PArrowLeft), ArrowRight = L(PArrowRight), ArrowUpRight = L(PArrowUpRight), Compare = L(ArrowsLeftRight), Expand = L(ArrowsOut);
export const Baby = L(PBaby), Landmark = L(Bank), Dumbbell = L(Barbell), Building2 = L(Buildings), Building = L(PBuilding), CalendarCheck = L(PCalendarCheck);
export const Car = L(PCar), Check = L(PCheck), Clock = L(PClock), Download = L(DownloadSimple), Mail = L(EnvelopeSimple), Gamepad2 = L(GameController);
export const Handshake = L(PHandshake), Heart = L(PHeart), Home = L(House), IndianRupee = L(CurrencyInr), ListChecks = L(PListChecks), Lock = L(PLock);
export const MapPin = L(PMapPin), MapPinned = L(MapTrifold), Menu = L(PList), MessageCircle = L(WhatsappLogo), Phone = L(PPhone), PhoneCall = L(PPhoneCall);
export const Plus = L(PPlus), Search = L(MagnifyingGlass), Send = L(PaperPlaneTilt), Share2 = L(ShareNetwork), ShieldCheck = L(PShieldCheck), SlidersHorizontal = L(PSliders);
export const Trash2 = L(Trash), Trees = L(Tree), Waves = L(SwimmingPool), X = L(PX), Zap = L(Lightning), Footprints = L(PersonSimpleRun), Loader2 = L(SpinnerGap);
export const ArrowUp = L(PArrowUp), ArrowDown = L(PArrowDown), List = L(Rows), LayoutGrid = L(SquaresFour), Minus = L(PMinus), Briefcase = L(PBriefcase), Lift = L(Elevator);
