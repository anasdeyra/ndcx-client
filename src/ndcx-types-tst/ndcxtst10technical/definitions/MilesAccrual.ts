import { MilesAccrualId } from "./MilesAccrualId";
import { MilesAccrualDetails } from "./MilesAccrualDetails";

/** milesAccrual */
export interface MilesAccrual {
    /** milesAccrualId */
    milesAccrualId?: MilesAccrualId;
    /** milesAccrualDetails[] */
    milesAccrualDetails?: Array<MilesAccrualDetails>;
}
