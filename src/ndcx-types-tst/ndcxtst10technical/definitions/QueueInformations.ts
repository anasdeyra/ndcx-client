import { QueueDetail } from "./QueueDetail";
import { CategoryDetail } from "./CategoryDetail";
import { DateRange } from "./DateRange";
import { Informations } from "./Informations";

/**
 * queueInformations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface QueueInformations {
    /** queueDetail */
    queueDetail?: QueueDetail;
    /** categoryDetail */
    categoryDetail?: CategoryDetail;
    /** dateRange */
    dateRange?: DateRange;
    /** informations */
    informations?: Informations;
}
