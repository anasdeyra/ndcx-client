import { Carriers } from "./Carriers";
import { DateTimes } from "./DateTimes";
import { ClassesOfService } from "./ClassesOfService";
import { StopLocations2 } from "./StopLocations2";
import { FareBasisCodes } from "./FareBasisCodes";
import { FlightNumbers } from "./FlightNumbers";

/** ReservationInfo */
export interface ReservationInfo {
    /** Carriers */
    Carriers?: Carriers;
    /** DateTimes */
    DateTimes?: DateTimes;
    /** ClassesOfService */
    ClassesOfService?: ClassesOfService;
    /** StopLocations */
    StopLocations?: StopLocations2;
    /** FareBasisCodes */
    FareBasisCodes?: FareBasisCodes;
    /** FlightNumbers */
    FlightNumbers?: FlightNumbers;
    /** ProperNameSimpleType|xs:string|maxLength */
    PassengerName?: string;
    /** CountrySimpleType|xs:string|pattern */
    ResidenceCode?: string;
    /** TicketNumberSimpleType|xs:string|minLength,maxLength */
    PassengerTktNbr?: string;
    /** ShortDescSimpleType|xs:string|maxLength */
    AgencyInfo?: string;
}
