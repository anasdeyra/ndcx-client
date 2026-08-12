import { McoType } from "./McoType";
import { McoInformation } from "./McoInformation";
import { GroupOfFareElements } from "./GroupOfFareElements";

/** mcoRecord */
export interface McoRecord {
    /** mcoType */
    mcoType?: McoType;
    /** mcoInformation */
    mcoInformation?: McoInformation;
    /** groupOfFareElements[] */
    groupOfFareElements?: Array<GroupOfFareElements>;
}
