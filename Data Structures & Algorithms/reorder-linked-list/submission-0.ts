/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {void}
     */
    reorderList(head: ListNode | null): void {
    if (head === null || head.next === null) return;
        let slow = head
        let fast = head
        while(fast.next !== null && fast.next.next !== null){
            slow = slow.next
            fast = fast.next.next
        }
        let second = slow.next
        let cur = second
        slow.next = null
        let prev = null
        while (cur != null){
            let next = cur.next
            cur.next = prev
            prev = cur
            cur = next
        }
        let first = head
        second = prev
        while(second !==null){
            let a = first.next
            let b = second.next
            first.next = second
            second.next = a
            first = a
            second = b
        }
        console.log(first)
    }
}
