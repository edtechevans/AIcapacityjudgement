// Shared text-size control and vocabulary for all learning pathways.
function readingTools(words,large,early=false){
 const action=early?'data-reading':'data-action="reading"';
 return '<div class="reading-tools '+(early?'elementary-tools':'learning-aid')+'" role="group" aria-label="Reading tools">'+
  '<button type="button" '+action+' aria-pressed="'+large+'" title="Larger text">Text size</button>'+words+'</div>';
}
