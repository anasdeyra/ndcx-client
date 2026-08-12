import { TrainProductInfo1 } from "./TrainProductInfo1";
import { ReservableStatus } from "./ReservableStatus";
import { TripDateTime } from "./TripDateTime";
import { DepLocation } from "./DepLocation";
import { RoomstayIndex } from "./RoomstayIndex";

/**
 * railLeg
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RailLeg {
    /** trainProductInfo */
    trainProductInfo?: TrainProductInfo1;
    /** reservableStatus */
    reservableStatus?: ReservableStatus;
    /** legDateTime[] */
    legDateTime?: Array<TripDateTime>;
    /** depLocation */
    depLocation?: DepLocation;
    /** arrLocation */
    arrLocation?: DepLocation;
    /** legReference */
    legReference?: RoomstayIndex;
}
