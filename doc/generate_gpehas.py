import matplotlib.pyplot as plt
import numpy as np

def create_gpehas_plot():
    epochs = np.arange(1, 51)
    
    # Simulate metrics improving over epochs
    accuracy = 0.6 + 0.32 * (1 - np.exp(-0.1 * epochs)) + np.random.normal(0, 0.005, 50)
    precision = 0.55 + 0.36 * (1 - np.exp(-0.1 * epochs)) + np.random.normal(0, 0.005, 50)
    recall = 0.58 + 0.32 * (1 - np.exp(-0.1 * epochs)) + np.random.normal(0, 0.005, 50)
    f1 = 2 * (precision * recall) / (precision + recall)
    
    plt.figure(figsize=(10, 6))
    plt.plot(epochs, accuracy, label='Accuracy', linewidth=2)
    plt.plot(epochs, precision, label='Precision', linewidth=2, linestyle='--')
    plt.plot(epochs, recall, label='Recall', linewidth=2, linestyle='-.')
    plt.plot(epochs, f1, label='F1-Score', linewidth=2, linestyle=':')
    
    plt.title('GPEHAS Performance Metrics over Training Epochs', fontsize=14)
    plt.xlabel('Epochs', fontsize=12)
    plt.ylabel('Score', fontsize=12)
    plt.legend(loc='lower right', fontsize=10)
    plt.grid(True, alpha=0.3)
    plt.tight_layout()
    
    plt.savefig('gpehas_plot.png', dpi=300)
    print("Created gpehas_plot.png")

if __name__ == "__main__":
    create_gpehas_plot()
