import { FlightInformationType } from "./FlightInformationType";
import { BoardPointOrOffPoint } from "./BoardPointOrOffPoint";
import { AirlineCodeOrFlightNumber } from "./AirlineCodeOrFlightNumber";
import { ClassOfService } from "./ClassOfService";
import { SegmentStatus } from "./SegmentStatus";

/** flightInformation */
export interface FlightInformation2 {
    /** flightInformationType */
    flightInformationType?: FlightInformationType;
    /** boardPointOrOffPoint[] */
    boardPointOrOffPoint?: Array<BoardPointOrOffPoint>;
    /** airlineCodeOrFlightNumber[] */
    airlineCodeOrFlightNumber?: Array<AirlineCodeOrFlightNumber>;
    /** classOfService[] */
    classOfService?: Array<ClassOfService>;
    /** segmentStatus[] */
    segmentStatus?: Array<SegmentStatus>;
}
