function positionAt(event) {
    const { top, height } = event.currentTarget.getBoundingClientRect();
    const fraction = (event.clientY - top) / height;
    if (fraction < 1 / 3)
        return 'before';
    if (fraction > 2 / 3)
        return 'after';
    return 'inside';
}
// Keep the drag local to this table. External text is never a row index.
export function createRowDrag() {
    let sourceIndex = -1;
    let source;
    let marked;
    function clearMark() {
        if (marked)
            delete marked.dataset.dropPosition;
        marked = undefined;
    }
    function finish() {
        clearMark();
        sourceIndex = -1;
        source = undefined;
    }
    function rowDrag(target, targetIndex, { onRowDrop, canDropRow, onRowOrderChange, }) {
        function candidate(event) {
            if (sourceIndex < 0 || sourceIndex === targetIndex)
                return;
            const position = onRowDrop ? positionAt(event)
                : sourceIndex < targetIndex ? 'after' : 'before';
            const drop = { source, target, sourceIndex, targetIndex, position };
            if (!canDropRow || canDropRow(drop))
                return drop;
        }
        return {
            draggable: true,
            onDragStart(event) {
                finish();
                source = target;
                sourceIndex = targetIndex;
                event.dataTransfer.effectAllowed = 'move';
                event.dataTransfer.setData('text/plain', String(targetIndex));
            },
            onDragOver(event) {
                const drop = candidate(event);
                if (!drop) {
                    clearMark();
                    return;
                }
                event.preventDefault();
                event.dataTransfer.dropEffect = 'move';
                if (marked !== event.currentTarget)
                    clearMark();
                marked = event.currentTarget;
                if (marked.dataset.dropPosition !== drop.position) {
                    marked.dataset.dropPosition = drop.position;
                }
            },
            onDragLeave(event) {
                if (marked !== event.currentTarget)
                    return;
                const next = event.relatedTarget;
                if (!(next instanceof Node && marked.contains(next)))
                    clearMark();
            },
            onDragEnd: finish,
            onDrop(event) {
                if (sourceIndex < 0)
                    return;
                event.preventDefault();
                const drop = candidate(event);
                finish();
                if (!drop)
                    return;
                if (onRowDrop)
                    onRowDrop(drop);
                else
                    onRowOrderChange?.(drop.sourceIndex, drop.targetIndex);
            },
        };
    }
    return { rowDrag, finish };
}
