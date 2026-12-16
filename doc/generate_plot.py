import matplotlib.pyplot as plt
import numpy as np

# Data simulation for Active Learning vs Random Sampling
iterations = np.arange(1, 11)
# Random Sampling Accuracy (slow improvement)
acc_random = [0.70, 0.72, 0.73, 0.75, 0.76, 0.78, 0.79, 0.80, 0.81, 0.82]
# Active Learning Accuracy (faster improvement)
acc_al = [0.72, 0.78, 0.83, 0.86, 0.88, 0.89, 0.90, 0.91, 0.915, 0.92]

plt.figure(figsize=(8, 6))
plt.plot(iterations, acc_random, 'r--o', label='Random Sampling')
plt.plot(iterations, acc_al, 'b-s', label='Active Learning (Ours)')

plt.title('Learning Curve: Accuracy vs. AL Iterations', fontsize=14)
plt.xlabel('Active Learning Iterations', fontsize=12)
plt.ylabel('Validation Accuracy', fontsize=12)
plt.legend(fontsize=12)
plt.grid(True, linestyle='--', alpha=0.7)
plt.tight_layout()

plt.savefig('learning_curve.png', dpi=300)
print("Created learning_curve.png")
