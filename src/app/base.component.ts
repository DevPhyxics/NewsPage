import { Subject } from "rxjs";

export abstract class BaseComponent {
    $destroyed: Subject<boolean> = new Subject();

    OnDestroy(): void {
        this.$destroyed.next(true);
        this.$destroyed.complete();
    }
}