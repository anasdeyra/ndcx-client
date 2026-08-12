import { BucketInfo } from "./BucketInfo";
import { BucketDetails } from "./BucketDetails";

/** buckets */
export interface Buckets {
    /** bucketInfo */
    bucketInfo?: BucketInfo;
    /** bucketDetails[] */
    bucketDetails?: Array<BucketDetails>;
}
