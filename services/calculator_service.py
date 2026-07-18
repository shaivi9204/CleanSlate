from typing import Dict, List

class NicotineCalculator:
    def calculate_reduction_plan(
        self,
        current_nicotine: float,
        target_reduction: int,
        timeline_days: int = 30
    ) -> Dict:
        """Calculate a nicotine reduction plan.
        
        Args:
            current_nicotine: Current daily nicotine intake in mg
            target_reduction: Percentage reduction target (e.g., 80 for 80%)
            timeline_days: Number of days for the reduction plan
            
        Returns:
            Dictionary containing reduction plan details
        """
        # Calculate daily reduction needed to achieve target
        daily_reduction = (current_nicotine * (target_reduction / 100)) / timeline_days
        
        # Calculate weekly targets
        weekly_targets = [current_nicotine - (daily_reduction * 7 * i) for i in range(1, (timeline_days // 7) + 1)]
        
        return {
            "daily_reduction": daily_reduction,
            "weekly_targets": weekly_targets,
            "encouragement_message": f"You're taking a great step towards reducing your nicotine intake by {target_reduction}% over {timeline_days} days."
        }