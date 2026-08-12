import { SpecificRecItem } from "./SpecificRecItem";
import { SpecificProductDetails } from "./SpecificProductDetails";

/** specificRecDetails */
export interface SpecificRecDetails {
    /** specificRecItem */
    specificRecItem?: SpecificRecItem;
    /** specificProductDetails[] */
    specificProductDetails?: Array<SpecificProductDetails>;
}
