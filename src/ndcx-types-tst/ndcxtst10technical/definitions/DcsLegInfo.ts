import { LegPosition } from "./LegPosition";
import { Leg } from "./Leg";
import { PaxType } from "./PaxType";
import { SeatDelivery } from "./SeatDelivery";
import { PaxStatus } from "./PaxStatus";
import { AccregReason } from "./AccregReason";
import { RegradeCabin } from "./RegradeCabin";
import { AcceptanceChannel } from "./AcceptanceChannel";
import { CompensationData } from "./CompensationData";

/** dcsLegInfo */
export interface DcsLegInfo {
    /** legPosition */
    legPosition?: LegPosition;
    /** leg */
    leg?: Leg;
    /** paxType */
    paxType?: PaxType;
    /** seatDelivery */
    seatDelivery?: SeatDelivery;
    /** paxStatus */
    paxStatus?: PaxStatus;
    /** accregReason[] */
    accregReason?: Array<AccregReason>;
    /** regradeCabin */
    regradeCabin?: RegradeCabin;
    /** acceptanceChannel */
    acceptanceChannel?: AcceptanceChannel;
    /** compensationData */
    compensationData?: CompensationData;
}
