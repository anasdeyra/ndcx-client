import { RoomInformation } from "./RoomInformation";
import { Children } from "./Children";
import { TariffDetails } from "./TariffDetails";
import { RateCodeIndicator } from "./RateCodeIndicator";

/** roomRateDetails */
export interface RoomRateDetails {
    /** roomInformation */
    roomInformation?: RoomInformation;
    /** children[] */
    children?: Array<Children>;
    /** tariffDetails */
    tariffDetails?: TariffDetails;
    /** rateCodeIndicator */
    rateCodeIndicator?: RateCodeIndicator;
}
