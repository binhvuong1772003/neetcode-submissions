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
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode {
        let dummy = new ListNode(0)
        let cur = dummy
        let carry = 0
        while(l1!== null || l2 !== null || carry !== 0){
            let a = l1 !== null ? l1.val : 0
            let b = l2 !== null ? l2.val : 0
            let sum = a + b + carry
            let c = sum % 10
            carry = (sum-c)/10
            cur.next = new ListNode(c)
            cur = cur.next
            if (l1 !== null) l1 = l1.next
            if (l2 !== null)  l2 = l2.next
        }
        return dummy.next
        
    }
}
