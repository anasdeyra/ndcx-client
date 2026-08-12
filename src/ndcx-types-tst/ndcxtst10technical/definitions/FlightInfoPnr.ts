import { TravelResponseDetails } from "./TravelResponseDetails";
import { TimeTableDate } from "./TimeTableDate";
import { TerminalEquipmentDetails1 } from "./TerminalEquipmentDetails1";
import { CodeshareData } from "./CodeshareData";
import { Disclosure } from "./Disclosure";
import { StopDetails1 } from "./StopDetails1";
import { TrafficRestrictionData } from "./TrafficRestrictionData";
import { ReservationInfo } from "./ReservationInfo";
import { IncidentalStopInfo } from "./IncidentalStopInfo";
import { AvlInfo1 } from "./AvlInfo1";

/** flightInfoPNR */
export interface FlightInfoPnr {
    /** travelResponseDetails */
    travelResponseDetails?: TravelResponseDetails;
    /** timeTableDate */
    timeTableDate?: TimeTableDate;
    /** terminalEquipmentDetails[] */
    terminalEquipmentDetails?: Array<TerminalEquipmentDetails1>;
    /** codeshareData */
    codeshareData?: CodeshareData;
    /** disclosure */
    disclosure?: Disclosure;
    /** stopDetails */
    stopDetails?: StopDetails1;
    /** trafficRestrictionData */
    trafficRestrictionData?: TrafficRestrictionData;
    /** reservationInfo */
    reservationInfo?: ReservationInfo;
    /** incidentalStopInfo[] */
    incidentalStopInfo?: Array<IncidentalStopInfo>;
    /** avlInfo[] */
    avlInfo?: Array<AvlInfo1>;
}
