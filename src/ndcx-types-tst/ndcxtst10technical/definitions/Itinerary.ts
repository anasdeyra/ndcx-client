import { RequestedSegmentRef } from "./RequestedSegmentRef";
import { DepartureLocalization } from "./DepartureLocalization";
import { ArrivalLocalization } from "./ArrivalLocalization";
import { TimeDetails } from "./TimeDetails";
import { FlightInfo } from "./FlightInfo";
import { FamilyInformation1 } from "./FamilyInformation1";
import { ValueSearch } from "./ValueSearch";
import { GroupOfFlights } from "./GroupOfFlights";
import { FlightInfoPnr } from "./FlightInfoPnr";
import { RequestedSegmentAction } from "./RequestedSegmentAction";
import { Attributes } from "./Attributes";

/** itinerary */
export interface Itinerary {
    /** requestedSegmentRef */
    requestedSegmentRef?: RequestedSegmentRef;
    /** departureLocalization */
    departureLocalization?: DepartureLocalization;
    /** arrivalLocalization */
    arrivalLocalization?: ArrivalLocalization;
    /** timeDetails */
    timeDetails?: TimeDetails;
    /** flightInfo */
    flightInfo?: FlightInfo;
    /** familyInformation */
    familyInformation?: FamilyInformation1;
    /** valueSearch[] */
    valueSearch?: Array<ValueSearch>;
    /** groupOfFlights[] */
    groupOfFlights?: Array<GroupOfFlights>;
    /** flightInfoPNR[] */
    flightInfoPNR?: Array<FlightInfoPnr>;
    /** requestedSegmentAction */
    requestedSegmentAction?: RequestedSegmentAction;
    /** attributes */
    attributes?: Attributes;
}
