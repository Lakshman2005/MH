import matplotlib.pyplot as plt
import matplotlib.patches as patches

def create_architecture_diagram():
    fig, ax = plt.subplots(figsize=(10, 6))
    ax.axis('off')

    # Define boxes [x, y, width, height]
    boxes = {
        'Sensors': [0.05, 0.4, 0.15, 0.2],
        'Preproc': [0.25, 0.4, 0.15, 0.2],
        'AL_Loop': [0.45, 0.3, 0.2, 0.4],
        'Model': [0.70, 0.4, 0.15, 0.2],
        'Oracle': [0.45, 0.05, 0.2, 0.15]
    }

    labels = {
        'Sensors': 'Data Acquisition\n(Wearable Sensors)',
        'Preproc': 'Preprocessing\n(Noise Removal,\nSegmentation)',
        'AL_Loop': 'Active Learning\nManager\n(Query Strategy)',
        'Model': 'Deep Learning\nModel\n(LSTM/GRU)',
        'Oracle': 'Oracle\n(Labeling)'
    }

    colors = {
        'Sensors': '#e1f5fe',
        'Preproc': '#fff9c4',
        'AL_Loop': '#ffe0b2',
        'Model': '#c8e6c9',
        'Oracle': '#f8bbd0'
    }

    # Draw boxes
    for key, rect in boxes.items():
        box = patches.FancyBboxPatch((rect[0], rect[1]), rect[2], rect[3], 
                                     boxstyle="round,pad=0.02", 
                                     linewidth=2, edgecolor='black', facecolor=colors[key])
        ax.add_patch(box)
        plt.text(rect[0] + rect[2]/2, rect[1] + rect[3]/2, labels[key], 
                 ha='center', va='center', fontsize=9, fontweight='bold')

    # Draw arrows
    arrows = [
        # Sensors -> Preproc
        ((0.20, 0.5), (0.25, 0.5)),
        # Preproc -> AL Loop
        ((0.40, 0.5), (0.45, 0.5)),
        # AL Loop <-> Model
        ((0.65, 0.55), (0.70, 0.55)),
        ((0.70, 0.45), (0.65, 0.45)),
        # AL Loop <-> Oracle
        ((0.55, 0.3), (0.55, 0.2)),
        ((0.55, 0.2), (0.55, 0.3))
    ]

    for start, end in arrows:
        ax.annotate('', xy=end, xytext=start, 
                    arrowprops=dict(facecolor='black', arrowstyle='->', lw=1.5))

    plt.title('System Architecture: Active Learning for Anxiety Detection', fontsize=14)
    plt.tight_layout()
    plt.savefig('architecture_diagram.png', dpi=300)
    print("Created architecture_diagram.png")

if __name__ == "__main__":
    create_architecture_diagram()
