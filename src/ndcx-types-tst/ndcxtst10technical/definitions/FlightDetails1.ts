import { FlightInformation } from "./FlightInformation";
import { AvlInfo } from "./AvlInfo";
import { TechnicalStop } from "./TechnicalStop";

/** flightDetails */
export interface FlightDetails1 {
    /** flightInformation */
    flightInformation?: FlightInformation;
    /** avlInfo[] */
    avlInfo?: Array<AvlInfo>;
    /** technicalStop[] */
    technicalStop?: Array<TechnicalStop>;
}
